// Quick local checks before uploading. Kashef runs the complete checks when you upload.
import { readFileSync } from 'node:fs';

const theme = JSON.parse(readFileSync(new URL('../theme.json', import.meta.url), 'utf8'));
const css = readFileSync(new URL('../theme.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const problems = [];

if (!/^[a-z0-9][a-z0-9-]{2,59}$/.test(theme.key ?? '')) problems.push('Use 3-60 lowercase letters, digits or dashes for "key".');
if (!/^\d+\.\d+\.\d+$/.test(String(theme.version ?? ''))) problems.push('Use a version like 1.0.0 for "version".');
for (const field of ['name', 'description']) {
  if (!theme[field]?.en || !theme[field]?.ar) problems.push(`Give "${field}" in English and Arabic.`);
}
for (const [token, value] of Object.entries(theme.tokens ?? {})) {
  if (/color|background|surface|text|muted|border/i.test(token) && !/^#[0-9a-fA-F]{6}$/.test(value)) problems.push(`Use #RRGGBB for "${token}".`);
}
for (const needle of ['@import', '<', '\\', 'expression(', 'javascript:']) {
  if (css.toLowerCase().includes(needle)) problems.push(`theme.css cannot contain "${needle}".`);
}
for (const match of css.matchAll(/url\(\s*['"]?([^'")]*)/gi)) {
  if (!match[1].startsWith('data:')) problems.push('url() can only hold data: images or fonts.');
}
const scope = [`[data-site-theme='${theme.key}']`, `[data-site-theme="${theme.key}"]`];
for (const match of css.matchAll(/(^|})\s*([^@{}][^{}]*)\{/g)) {
  for (const selector of match[2].split(',').map((part) => part.trim())) {
    if (/^(from|to|\d+%)$/.test(selector)) continue;
    if (!scope.some((prefix) => selector.startsWith(prefix))) problems.push(`Start "${selector}" with ${scope[0]}.`);
  }
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `✖ ${problem}`).join('\n'));
  process.exit(1);
}
console.log(`✔ ${theme.key} ${theme.version} looks ready to upload.`);
