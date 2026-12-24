import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("hello.ts prints the greeting and exits successfully", () => {
  const script = fileURLToPath(new URL("./hello.ts", import.meta.url));
  const { error, status, stdout, stderr } = spawnSync(process.execPath, [script], {
    encoding: "utf8",
  });

  assert.ifError(error);
  assert.equal(status, 0, stderr);
  assert.equal(stdout, "hello world\n");
});
