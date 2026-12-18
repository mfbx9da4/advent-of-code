import { readFileSync } from "fs";
import { join } from "path";

const file = process.argv[2] ?? "input.txt";
const lines = readFileSync(join(import.meta.dir, file), "utf8")
  .trimEnd()
  .split("\n");

function part1(lines: string[]) {
  const d: Record<string, number> = {};
  for (const line of lines) {
    d[line] = d[line] || 0;
    d[line] += 1;
  }
  const top = () => {
    let maxV = -1;
    let maxK = "";
    for (const [k, v] of Object.entries(d)) {
      if (v > maxV) {
        maxK = k;
        maxV = v;
      }
    }
    delete d[maxK];
    return Number(maxK);
  };
  return top() * top() * top();
}

function part2(lines: string[]) {
  const d: Record<string, number> = {};
  for (const line of lines) {
    d[line] = d[line] || 0;
    d[line] += 1;
  }
  const x = Object.entries(d)
    .sort((a, b) => a[1] - b[1])
    .map((x) => Number(x[0]));

  return x[0] * x[1] * x[2];
}

console.log("part1:", part1(lines));
console.log("part2:", part2(lines));
