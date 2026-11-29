#!/usr/bin/env node
// Fails when a hex colour appears outside design-system/css/mm.tokens.css.
// Every visual value must come from a token (var(--...)).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const ROOTS = [
  'pages',
  'src',
  'design-system',
  'scripts',
  'tailwind.config.ts',
];
const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.css']);
const ALLOWED = new Set(['design-system/css/mm.tokens.css']);
const HEX = /#[0-9a-fA-F]{3,8}\b/g;

const files = [];
const walk = path => {
  const stat = statSync(path);
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) walk(join(path, entry));
  } else if (EXTENSIONS.has(path.slice(path.lastIndexOf('.')))) {
    files.push(path);
  }
};
for (const root of ROOTS) walk(join(ROOT, root));

const offenders = [];
for (const file of files) {
  const rel = relative(ROOT, file);
  if (ALLOWED.has(rel) || rel === 'scripts/check-no-hex.mjs') continue;
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      for (const match of line.matchAll(HEX)) {
        offenders.push(`${rel}:${index + 1}  ${match[0]}`);
      }
    });
}

if (offenders.length > 0) {
  console.error('Hex colours found outside mm.tokens.css:');
  for (const offender of offenders) console.error(`  ${offender}`);
  process.exit(1);
}
console.log(
  `check-no-hex: ${files.length} files scanned, no stray hex values.`
);
