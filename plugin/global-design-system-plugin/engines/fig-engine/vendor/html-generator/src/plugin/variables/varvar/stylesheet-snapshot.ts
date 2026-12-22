import type { CollectionSnapshot, VariableSnapshot, VariableStylesheetSource } from './types';

export interface StylesheetSnapshot {
  collections: CollectionSnapshot[];
  variables: ReadonlyMap<string, VariableSnapshot>;
}

/** Resolve local variables and referenced library names before formatting CSS. */
export async function readStylesheetSnapshot(source: VariableStylesheetSource): Promise<StylesheetSnapshot> {
  const collections = await source.getLocalVariableCollectionsAsync();
  const ids = new Set<string>();
  const aliases = new Set<string>();
  const variables = new Map<string, VariableSnapshot>();
  function collectAliases(values: Readonly<Record<string, VariableValue>>) {
    for (const value of Object.values(values)) {
      if (value && typeof value === 'object' && 'type' in value && value.type === 'VARIABLE_ALIAS') aliases.add(value.id);
    }
  }
  for (const collection of collections) {
    for (const id of collection.variableIds) ids.add(id);
    if (collection.isExtension) {
      for (const values of Object.values((collection as ExtendedVariableCollection).variableOverrides)) collectAliases(values);
    }
  }
  for (const id of ids) {
    const variable = await source.getVariableByIdAsync(id);
    if (variable) {
      variables.set(id, variable);
      collectAliases(variable.valuesByMode);
    }
  }
  for (const id of aliases) {
    if (ids.has(id)) continue;
    const variable = await source.getVariableByIdAsync(id);
    if (variable) variables.set(id, variable);
  }
  return { collections, variables };
}
