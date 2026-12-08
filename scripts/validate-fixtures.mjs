import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const validator = path.join(root, "scripts/validate.mjs");
const fixtures = [
  ["pass.json", 0, "Content validation passed."],
  ["blank-result.json", 1, 'Node "fake-node": result is blank or contains the [X] placeholder.'],
  ["todo-content.json", 1, "TODO text is not allowed in a build."],
  ["uncleared-permissions.json", 1, 'Node "fake-node": cannot publish while permissions are uncleared.'],
  ["number-without-source.json", 1, 'Node "fake-node": numeric claim "42" has no source.'],
  ["missing-edge-node.json", 1, 'Edge "fake-edge": to node "absent-node" does not exist.'],
  ["placeholder-site-url.json", 1, "Production build: SITE_URL still uses the placeholder; configure the production domain."],
];

for (const [name, status, expected] of fixtures) {
  const env = { ...process.env };
  delete env.PORTFOLIO_BUILD_MODE;
  const result = spawnSync(process.execPath, [validator, path.join(root, "scripts/fixtures", name)], { encoding: "utf8", env });
  const output = `${result.stdout}${result.stderr}`;
  if (result.status !== status || !output.includes(expected)) {
    console.error(`Fixture ${name} failed its expectation.`);
    console.error(output);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log("All content validation fixtures passed.");
