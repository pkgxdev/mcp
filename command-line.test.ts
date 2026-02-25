import { strict as assert } from "node:assert";
import test from "node:test";
import { parseCommandLine } from "./command-line";

test("parseCommandLine handles quoted arguments", () => {
  const [cmd, args] = parseCommandLine('npx "foo bar" --x');
  assert.equal(cmd, "npx");
  assert.deepEqual(args, ["foo bar", "--x"]);
});

test("parseCommandLine handles escaped spaces", () => {
  const [cmd, args] = parseCommandLine("tool foo\\ bar baz");
  assert.equal(cmd, "tool");
  assert.deepEqual(args, ["foo bar", "baz"]);
});

test("parseCommandLine returns empty tuple for empty input", () => {
  const [cmd, args] = parseCommandLine("");
  assert.equal(cmd, "");
  assert.deepEqual(args, []);
});
