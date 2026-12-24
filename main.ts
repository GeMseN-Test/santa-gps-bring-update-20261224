// Santa GPS meta update (Bring): names the one sponsor bounty whose counted
// entrants this entry claims. The house counts distinct people in its own
// database; this program only has to hand it a clean BOUNTY.json.
//
// Contract with the grader:
//   - BOUNTY.json sits beside this file (MAKEFUN_BOT_DIR when provided).
//   - The validated file is copied into MAKEFUN_OUTPUT_DIR.
//   - Only the copied file gets mode 0644. The output directory itself is
//     never chmodded and never removed; it belongs to the grader.
import { copyFileSync, existsSync, mkdirSync, readFileSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SPONSOR_SLUG = "u-gemsen-one-line-from-santa-s-gps-after-the-ninth-75b1715b";
const EXPECTED_URL = `https://make.fun/bounty/${SPONSOR_SLUG}`;

function fail(message: string): never {
  console.error(`santa-gps-bring-update: ${message}`);
  process.exit(1);
}

function botDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && existsSync(join(fromEnv, "BOUNTY.json"))) return resolve(fromEnv);
  const beside = dirname(fileURLToPath(import.meta.url));
  if (existsSync(join(beside, "BOUNTY.json"))) return beside;
  if (existsSync(join(process.cwd(), "BOUNTY.json"))) return process.cwd();
  return fail("BOUNTY.json not found beside main.ts, in MAKEFUN_BOT_DIR, or in cwd");
}

function main(): void {
  const source = join(botDir(), "BOUNTY.json");
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(source, "utf8"));
  } catch (err) {
    fail(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  }
  const bounties = (parsed as { bounties?: unknown }).bounties;
  if (!Array.isArray(bounties) || bounties.length !== 1) {
    fail("BOUNTY.json must name exactly one bounty");
  }
  if (typeof bounties[0] !== "string") fail("bounty entry must be a string URL");
  const slug = bounties[0].replace("https://make.fun/bounty/", "");
  if (
    slug.length === 0 ||
    slug.length > 80 ||
    slug.includes("--") ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  ) {
    fail(`bounty slug is malformed: ${slug}`);
  }
  if (bounties[0] !== EXPECTED_URL) {
    fail(`BOUNTY.json must name ${EXPECTED_URL}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "BOUNTY.json");
  if (resolve(dest) === resolve(source)) fail("output BOUNTY.json must differ from source");
  copyFileSync(source, dest);
  chmodSync(dest, 0o644); // the copied file only, never the directory
  console.log(`santa-gps-bring-update: wrote ${dest} naming ${SPONSOR_SLUG}`);
}

main();
