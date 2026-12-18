import { mkdirSync, writeFileSync } from "node:fs";

const entry = `import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Relational compare keeps ordering exact for large safe-integer ids.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);
process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
