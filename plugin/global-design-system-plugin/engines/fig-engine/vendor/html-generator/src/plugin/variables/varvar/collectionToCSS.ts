import { readStylesheetSnapshot, type StylesheetSnapshot } from './stylesheet-snapshot';
import { rgbToCssColor } from "./color";
import {
  toCssVar,
  toCodeSyntaxCssVar,
  DEFAULT_GROUP_SEPARATOR,
  SINGLE_GROUP_SEPARATOR,
  recordEmittedVarName,
  recordRejectedCodeSyntax,
  buildCollisionComment,
  buildCodeSyntaxComment
} from "./stringTransformation";
import type { NameOptions } from "./stringTransformation";
import { shouldUnitizeNumericValue } from "./scopeToDTCG";
import { formatFloat32 } from "./numberFormat";
import { DEFAULT_UNIT_OPTIONS, formatNumericValue, toUnitOptions } from "./units";
import type { UnitOptions } from "./units";
import type { CollectionSnapshot, ExportUnit, VariableSnapshot, VariableStylesheetSource } from "./types";

/**
 * Resolves the `--`-prefixed CSS custom property name a variable is emitted as.
 * With the code-syntax option on, a usable `codeSyntax.WEB` wins over the name
 * derived from the Figma variable name; anything that couldn't be a custom
 * property name is recorded and falls back to the derived name.
 * @param figVar - The Figma variable being named
 * @param groupSeparator - What Figma's `/` group delimiter becomes in the name
 * @param nameOptions - Per-run code-syntax option and rejection registry
 */
function resolveCssVarName(figVar: VariableSnapshot, groupSeparator: string, nameOptions: NameOptions): string {
  if (nameOptions.useCodeSyntaxName) {
    const override = figVar.codeSyntax?.WEB;
    const fromCodeSyntax = toCodeSyntaxCssVar(override);
    if (fromCodeSyntax) {
      return fromCodeSyntax;
    }
    if (typeof override === "string" && override.trim() !== "") {
      recordRejectedCodeSyntax(nameOptions.rejectedCodeSyntax, figVar.name, override);
    }
  }
  return toCssVar(nameOptions.variableNames?.get(figVar.id) ?? figVar.name, true, groupSeparator);
}

const validTypes = new Set(["COLOR", "FLOAT", "BOOLEAN", "STRING"]);

/**
 * Formats a resolved (non-alias) variable value as a CSS custom property value
 * @param value - The raw variable value
 * @param resolvedType - The variable's resolved data type
 * @param scopes - The variable's scopes, used to decide dimension formatting
 * @param unitOptions - The unit (and root font size) numeric dimensions are emitted with
 * @param appendPxToUnscoped - Also unitize numbers whose scoping is undecided
 */
function formatCssValue(
  value: VariableValue,
  resolvedType: VariableResolvedDataType,
  scopes: VariableScope[],
  unitOptions: UnitOptions,
  appendPxToUnscoped: boolean
): string {
  const isColor = resolvedType === "COLOR";
  const isNumber = resolvedType === "FLOAT";
  const isBool = resolvedType === "BOOLEAN";

  return isColor
    ? rgbToCssColor(value as RGBA)
    : isNumber
      ? shouldUnitizeNumericValue(scopes, appendPxToUnscoped)
        ? formatNumericValue(Number(value), unitOptions)
        : formatFloat32(Number(value))
      : isBool
        ? Boolean(value) ? 'var(--TRUE)' : 'var(--FALSE)'
        : `"${String(value)}"`;
}

/**
 * Resolves a VARIABLE_ALIAS value into a CSS var() reference
 * @param alias - The variable alias to resolve
 * @param groupSeparator - What Figma's `/` group delimiter becomes in the name
 * @param nameOptions - Per-run code-syntax option and rejection registry
 */
function resolveCssAliasValue(alias: VariableAlias, groupSeparator: string, nameOptions: NameOptions, source: StylesheetSnapshot): string {
  const linkedVar = source.variables.get(alias.id) ?? null;
  if (!linkedVar) {
    return "initial";
  }
  return `var(${resolveCssVarName(linkedVar, groupSeparator, nameOptions)})`;
}

/**
 * Processes a variable collection into CSS format
 * @param collection - The variable collection to process
 * @param groupSeparator - What Figma's `/` group delimiter becomes in variable names
 * @param nameRegistry - Collects emitted name -> source names, for collision reporting
 * @param nameOptions - Per-run code-syntax option and rejection registry
 * @param unitOptions - The unit (and root font size) numeric dimensions are emitted with
 * @param appendPxToUnscoped - Also unitize numbers whose scoping is undecided
 * @returns Object containing root variables and theme-specific CSS blocks
 */
function processCollection({
    name,
    modes,
    variableIds,
    defaultModeId,
  }: CollectionSnapshot, groupSeparator: string, nameRegistry: Map<string, Set<string>>, nameOptions: NameOptions, unitOptions: UnitOptions, appendPxToUnscoped: boolean, source: StylesheetSnapshot): { root: string[], theme: string[] } {
  const collection: string[] = [];
  let rootVars: string[] = [];

  for(const mode of modes) {
    const cssVars: string[] = [];
    const aliasVars: string[] = [];

    for (const variableId of variableIds) {
      const figVar = source.variables.get(variableId) ?? null;
      if (figVar !== null) {
        const { name: varName, resolvedType, valuesByMode, scopes, description } = figVar;
        const value = valuesByMode[mode.modeId];

        if (value !== undefined && validTypes.has(resolvedType)) {
          const cssVarName = resolveCssVarName(figVar, groupSeparator, nameOptions);
          const isAlias = typeof value === 'object' && 'type' in value && value.type === 'VARIABLE_ALIAS';
          const cssValue = isAlias
            ? resolveCssAliasValue(value, groupSeparator, nameOptions, source)
            : formatCssValue(value, resolvedType, scopes, unitOptions, appendPxToUnscoped);

          recordEmittedVarName(nameRegistry, cssVarName, varName);
          const declaration = `  ${cssVarName}: ${cssValue};${description ? `\t/* ${description} */` : ''}`;
          cssVars.push(declaration);
          if (isAlias) aliasVars.push(declaration);
        }
      }
    }
    // The collection's OWN default mode is what nodes resolve to — that is what
    // belongs at :root. Emitting only modes *named* "Default"/"Mode 1" left every
    // collection whose modes are called anything else ("Light"/"Dark",
    // "Desktop"/"Mobile", …) with no :root definitions at all, so every
    // variable-bound color in the document resolved to var(--undefined) and was
    // silently dropped by the browser. A collection that reports no default
    // mode (should not happen) falls back to its first mode, mirroring the
    // collector's own rule.
    const isRoot = mode.modeId === (defaultModeId ?? modes[0]?.modeId);
    if (isRoot) rootVars.push(...cssVars);
    // A nested frame can explicitly return to this collection's default.
    if (!isRoot || modes.length > 1 || aliasVars.length) {
      const selector = `.${toCssVar(name)}--${toCssVar(mode.name)}`;
      const scopedVars = modes.length === 1 ? aliasVars : cssVars;
      collection.push(`${selector} {\n${scopedVars.join('\n')}\n}`);
    }
  }
  return { root: rootVars, theme: collection };
}

/**
 * Processes an Enterprise extended variable collection into CSS. Only values
 * actually overridden in this collection are emitted; inherited values are
 * left out entirely. Root-mode overrides are merged into the same shared
 * :root block after the parent's declarations, so standard CSS cascade
 * applies them correctly without duplicating the full inherited set.
 * @param extCollection - The extended variable collection to process
 * @param groupSeparator - What Figma's `/` group delimiter becomes in variable names
 * @param nameRegistry - Collects emitted name -> source names, for collision reporting
 * @param nameOptions - Per-run code-syntax option and rejection registry
 * @param unitOptions - The unit (and root font size) numeric dimensions are emitted with
 * @param appendPxToUnscoped - Also unitize numbers whose scoping is undecided
 */
function processExtendedCollection(extCollection: ExtendedVariableCollection, groupSeparator: string, nameRegistry: Map<string, Set<string>>, nameOptions: NameOptions, unitOptions: UnitOptions, appendPxToUnscoped: boolean, source: StylesheetSnapshot): { root: string[], theme: string[] } {
  const { name, modes, variableIds, variableOverrides, defaultModeId } = extCollection;
  const collection: string[] = [];
  let rootVars: string[] = [];

  for (const mode of modes) {
    const cssVars: string[] = [];
    const aliasVars: string[] = [];

    for (const variableId of variableIds) {
      const figVar = source.variables.get(variableId) ?? null;
      if (figVar !== null) {
        const { name: varName, resolvedType, scopes, description } = figVar;

        if (validTypes.has(resolvedType)) {
          const overridesForVar = variableOverrides[variableId];
          const overrideValue: VariableValue | undefined = overridesForVar
            ? overridesForVar[mode.modeId]
            : undefined;

          if (overrideValue === undefined) {
            continue;
          }

          const cssVarName = resolveCssVarName(figVar, groupSeparator, nameOptions);
          const isAlias = typeof overrideValue === 'object' && 'type' in overrideValue && overrideValue.type === 'VARIABLE_ALIAS';
          const cssValue = isAlias
            ? resolveCssAliasValue(overrideValue, groupSeparator, nameOptions, source)
            : formatCssValue(overrideValue, resolvedType, scopes, unitOptions, appendPxToUnscoped);

          recordEmittedVarName(nameRegistry, cssVarName, varName);
          const declaration = `  ${cssVarName}: ${cssValue};${description ? `\t/* ${description} */` : ''}`;
          cssVars.push(declaration);
          if (isAlias) aliasVars.push(declaration);
        }
      }
    }
    // Same rule as a base collection: the collection's own default mode is the
    // one nodes resolve to, so that is the one that must reach :root. No
    // reported default falls back to the first mode.
    const isRoot = mode.modeId === (defaultModeId ?? modes[0]?.modeId);
    if (isRoot) rootVars.push(...cssVars);
    if (!isRoot || modes.length > 1 || aliasVars.length) {
      const selector = `.${toCssVar(name)}--${toCssVar(mode.name)}`;
      const scopedVars = modes.length === 1 ? aliasVars : cssVars;
      collection.push(`${selector} {\n${scopedVars.join('\n')}\n}`);
    }
  }
  return { root: rootVars, theme: collection };
}

/**
 * Exports all local variable collections to CSS format
 * @param useSingleDashSeparator - Join Figma groups with a single dash instead of `--`
 * @param useCodeSyntaxName - Emit each variable under its Web code syntax, when it has one
 * @param exportUnit - The unit FLOAT values Figma scopes as dimensions are emitted
 *        with. Scopes explicitly mapped to a non-dimension type stay unitless regardless.
 * @param rootFontSize - What a `rem` conversion divides by
 * @param appendPxToUnscoped - Also give the unit to FLOAT values whose scoping is
 *        undecided (no scopes, or ALL_SCOPES). Off by default: nothing about those
 *        variables says they are lengths.
 * @returns CSS string with custom properties and theme selectors
 */
export const exportToCSS = async (useSingleDashSeparator: boolean = false, useCodeSyntaxName: boolean = false, exportUnit: ExportUnit = DEFAULT_UNIT_OPTIONS.unit, rootFontSize: number = DEFAULT_UNIT_OPTIONS.rootFontSize, appendPxToUnscoped: boolean = false, variableNames?: ReadonlyMap<string, string>, source: VariableStylesheetSource = figma.variables): Promise<string> => {
  const snapshot = await readStylesheetSnapshot(source);
  return renderCSS(snapshot, useSingleDashSeparator, useCodeSyntaxName, exportUnit, rootFontSize, appendPxToUnscoped, variableNames);
};

export const renderCSS = (source: StylesheetSnapshot, useSingleDashSeparator: boolean = false, useCodeSyntaxName: boolean = false, exportUnit: ExportUnit = DEFAULT_UNIT_OPTIONS.unit, rootFontSize: number = DEFAULT_UNIT_OPTIONS.rootFontSize, appendPxToUnscoped: boolean = false, variableNames?: ReadonlyMap<string, string>): string => {
  const { collections } = source;
  const groupSeparator = useSingleDashSeparator ? SINGLE_GROUP_SEPARATOR : DEFAULT_GROUP_SEPARATOR;
  const unitOptions = toUnitOptions(exportUnit, rootFontSize);
  try {
    const rootVars = new Set<string>();  // Use Set to avoid duplicates
    const nonRootBlocks: string[] = [];
    const nameRegistry = new Map<string, Set<string>>();
    const nameOptions: NameOptions = { useCodeSyntaxName, rejectedCodeSyntax: new Map<string, string>(), variableNames };

    const baseCollections = collections.filter((collection) => !collection.isExtension);
    const extendedCollections = collections.filter((collection) => collection.isExtension) as unknown as ExtendedVariableCollection[];

    // Base collections are processed first so any extended-collection
    // overrides are declared later in the merged :root block and win
    // the CSS cascade.
    for(const collection of baseCollections) {
      const { root, theme } = processCollection(collection, groupSeparator, nameRegistry, nameOptions, unitOptions, appendPxToUnscoped, source);
      root.forEach(v => rootVars.add(v));
      nonRootBlocks.push(...theme);
    }

    for (const extCollection of extendedCollections) {
      const { root, theme } = processExtendedCollection(extCollection, groupSeparator, nameRegistry, nameOptions, unitOptions, appendPxToUnscoped, source);
      root.forEach(v => rootVars.add(v));
      nonRootBlocks.push(...theme);
    }

    // Create single root selector with all variables including TRUE/FALSE
    const rootBlock = `:root {\n  --TRUE: 1;\n  --FALSE: 0;\n${Array.from(rootVars).join('\n')}\n}`;

    const collisionComment = buildCollisionComment(nameRegistry);
    const codeSyntaxComment = buildCodeSyntaxComment(nameOptions.rejectedCodeSyntax);

    return [
      ...(codeSyntaxComment ? [codeSyntaxComment] : []),
      ...(collisionComment ? [collisionComment] : []),
      rootBlock,
      ...nonRootBlocks
    ].join('\n\n');
  } catch (err) {
    console.error(err);
    return `/* Something went wrong while converting:
            ${err}*/`;
  }
};
