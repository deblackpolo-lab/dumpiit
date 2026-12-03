import { defineConfig } from "@playwright/test";
import path from "node:path";
const evidenceRoot = path.resolve(
  process.env.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-frontend-acceptance-v02",
);
export default defineConfig({
  timeout: 120000,
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile: path.join(evidenceRoot, "browser-results.json"),
      },
    ],
  ],
  use: {
    baseURL: "http://127.0.0.1:5173",
    viewport: { width: 1440, height: 900 },
    headless: true,
    launchOptions: {
      executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    },
    trace: "retain-on-failure",
  },
  outputDir: path.join(evidenceRoot, "test-artifacts"),
});
