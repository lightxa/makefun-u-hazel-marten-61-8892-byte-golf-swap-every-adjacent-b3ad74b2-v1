import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((file) => file.endsWith(".in")) || "";
const text = readFileSync(`${input}/${name}`, "utf8");
writeFileSync(`${output}/${name.replace(/\.in$/, ".out")}`, text.replace(/([^\n])([^\n])/gu, "$2$1"));
