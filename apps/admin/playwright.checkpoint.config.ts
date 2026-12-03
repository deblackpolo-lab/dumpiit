import { defineConfig } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import base from "./playwright.config";
const port = process.env.DUMPIIT_TEST_PORT ?? "5188";
if (!/^\d+$/.test(port) || Number(port) < 1024 || Number(port) > 65535) throw new Error("Invalid isolated local test port");
execFileSync(process.execPath, [fileURLToPath(new URL("./scripts/prepare-checkpoint-tests.mjs", import.meta.url)), port], { windowsHide: true });
export default defineConfig(base, {
  testDir: "./.checkpoint-browser-suite",
  use: { ...base.use, baseURL: "http://127.0.0.1:" + port },
});
