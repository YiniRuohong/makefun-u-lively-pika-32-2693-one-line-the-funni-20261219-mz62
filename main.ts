import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

const EXCUSE = SENTENCE;

export type Check = {
  ok: boolean;
  reason: string;
  length: number;
};

export function validateExcuse(text: string): Check {
  const length = text.length;
  if (length < 1) return { ok: false, reason: "empty", length };
  if (length > 199) return { ok: false, reason: "too long", length };
  if (text !== text.trimEnd()) {
    return { ok: false, reason: "trailing whitespace", length };
  }
  return { ok: true, reason: "ok", length };
}

async function main(): Promise<void> {
  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const check = validateExcuse(EXCUSE);

  if (!check.ok) {
    throw new Error(`refusing to write entry (${check.reason}, ${check.length})`);
  }

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${EXCUSE}\n`, "utf8");

  console.log(`wrote ${target}`);
  console.log(`length: ${check.length}`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
