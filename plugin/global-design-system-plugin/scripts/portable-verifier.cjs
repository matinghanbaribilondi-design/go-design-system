const fs = require('node:fs');
const path = require('node:path');

// Package the same verifier used by development, with its schemas embedded so
// an exported design system works without a checkout or npm dependencies.
module.exports = function portableVerifier() {
  const root = path.join(__dirname, '..');
  const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const schemas = Object.fromEntries(fs.readdirSync(path.join(root, 'schemas')).sort()
    .map(name => [name, JSON.parse(read(path.join(root, 'schemas', name)))]));
  const source = read(path.join(root, 'scripts', 'verify.mjs'));
  const schemaDirectory = "const SCHEMA_DIR = path.join(ROOT, 'schemas');";
  const schemaRead = 'JSON.parse(fs.readFileSync(path.join(SCHEMA_DIR, schemaName), \'utf8\'))';
  if (!source.includes(schemaDirectory) || !source.includes(schemaRead)) throw new Error('Verifier schema loader changed; update portable packaging.');
  return source.replace(schemaDirectory, 'const EMBEDDED_SCHEMAS = ' + JSON.stringify(schemas) + ';')
    .replace(schemaRead, 'EMBEDDED_SCHEMAS[schemaName]');
};
