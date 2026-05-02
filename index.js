import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { readFileSync, writeFileSync } from 'fs';

const FREE = new Set(['gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','live.com','protonmail.com','msn.com','me.com','mail.com','gmx.com','yandex.com']);

const [input='input.csv', output='output.csv', col='email'] = process.argv.slice(2);
const rows = parse(readFileSync(input), { columns: true, skip_empty_lines: true });
for (const r of rows) {
  const d = ((r[col]||'').split('@')[1]||'').trim().toLowerCase();
  r.website_pulled = (d && !FREE.has(d)) ? `https://${d}` : '';
}
writeFileSync(output, stringify(rows, { header: true }));
console.log(`OK pulled website for ${rows.length} rows`);