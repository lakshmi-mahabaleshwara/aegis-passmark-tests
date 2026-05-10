import { defineConfig } from "@playwright/test";
import "dotenv/config";

export default defineConfig({
  testDir: "./tests",
  timeout: 180_000,
  retries: 1,
  use: {
    headless: !!process.env.CI,
    screenshot: "on",
    trace: "on-first-retry",
  },
  reporter: [["html", { open: "never" }]],
});
