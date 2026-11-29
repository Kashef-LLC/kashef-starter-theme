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
// Split a selector list on top-level commas only, so ":where(h1, h2)" stays one selector.
const topLevel = (list) => {
  const parts = [''];
  let depth = 0;
  for (const char of list) {
    depth += '(['.includes(char) ? 1 : ')]'.includes(char) ? -1 : 0;
    if (char === ',' && depth === 0) parts.push('');
    else parts[parts.length - 1] += char;
  }
  return parts.map((part) => part.trim());
};
const scope = [`[data-site-theme='${theme.key}']`, `[data-site-theme="${theme.key}"]`];
for (const match of css.matchAll(/(?:^|[{};])([^{};]+)\{/g)) {
  const prelude = match[1].trim();
  if (prelude.startsWith('@')) continue;
  for (const selector of topLevel(prelude)) {
    if (/^(from|to|\d+%)$/.test(selector)) continue;
    if (!scope.some((prefix) => selector.startsWith(prefix))) problems.push(`Start "${selector}" with ${scope[0]}.`);
  }
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `✖ ${problem}`).join('\n'));
  process.exit(1);
}
console.log(`✔ ${theme.key} ${theme.version} looks ready to upload.`);
