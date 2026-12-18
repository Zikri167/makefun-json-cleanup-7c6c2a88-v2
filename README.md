# makefun-json-cleanup-7c6c2a88-v2

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Zikri167/makefun-json-cleanup-7c6c2a88-v2/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Zikri167/makefun-json-cleanup-7c6c2a88-v2/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [JSON Cleanup Sprint](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) bounty on make.fun.

The program in `main.ts` writes a short Node.js solution to `/output/entry.txt`. That solution reads a JSON array of records from stdin, keeps the first record for each `id`, sorts the survivors by ascending numeric `id`, and writes the resulting JSON array to stdout with every field preserved. It uses only the Node.js standard library: one synchronous stdin read, one pass through a `Map` indexed by `id`, and a relational comparator so large safe-integer ids order exactly.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Save the printed solution as `solution.mjs` and feed it records on stdin:

```sh
echo '[{"id":2,"name":"b"},{"id":1,"name":"a"},{"id":2,"name":"dup"}]' | node solution.mjs
# [{"id":1,"name":"a"},{"id":2,"name":"b"}]
```
