import { test, expect } from "@playwright/test";

/**
 * Debug test — no Passmark, just raw Playwright
 * Run: npx playwright test tests/debug.spec.ts --headed
 */

const AEGIS_HF_URL =
  process.env.AEGIS_HF_URL ||
  "https://lakshmi-mahabaleshwara-aegis-medical-image-deide-49497fa.hf.space";

test("Debug: check what Playwright sees", async ({ page }) => {
  test.setTimeout(60_000);

  console.log("Navigating to:", AEGIS_HF_URL);
  await page.goto(AEGIS_HF_URL, { waitUntil: "networkidle" });

  // Wait a bit for Gradio to render
  await page.waitForTimeout(5000);

  // Print the page title
  const title = await page.title();
  console.log("Page title:", title);

  // Print all visible text
  const bodyText = await page.locator("body").innerText();
  console.log("Page text (first 500 chars):", bodyText.substring(0, 500));

  // Check for iframe (HF wraps Spaces in iframes)
  const iframes = await page.locator("iframe").count();
  console.log("Number of iframes:", iframes);

  // Check for Gradio elements
  const buttons = await page.locator("button").count();
  console.log("Number of buttons:", buttons);

  // Take a screenshot
  await page.screenshot({ path: "debug-screenshot.png", fullPage: true });
  console.log("Screenshot saved to debug-screenshot.png");

  // If there's an iframe, try to get into it
  if (iframes > 0) {
    console.log("Found iframe — this is likely the issue!");
    const frame = page.frameLocator("iframe").first();
    const frameText = await frame.locator("body").innerText();
    console.log("Frame text (first 500 chars):", frameText.substring(0, 500));
  }

  expect(true).toBe(true);
});