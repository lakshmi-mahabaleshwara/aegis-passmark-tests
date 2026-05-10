import { test, expect } from "@playwright/test";
import { runSteps, configure } from "passmark";
import "dotenv/config";

configure({ ai: { gateway: "openrouter" } });

/**
 * Aegis Medical Image De-identification — Passmark Test Suite
 *
 * Tests the Aegis Gradio app deployed on Hugging Face Spaces.
 */

const AEGIS_HF_URL =
  process.env.AEGIS_HF_URL ||
  "https://lakshmi-mahabaleshwara-aegis-medical-image-deide-49497fa.hf.space";

const TEST_IMAGE = "tests/fixtures/test_abdomen_1.png";

// ─────────────────────────────────────────────────────────────────
// Test 1 — Page loads and key UI elements are visible
// ─────────────────────────────────────────────────────────────────

test("Aegis app loads with correct UI elements", async ({ page }) => {
  test.setTimeout(120_000);

  await runSteps({
    page,
    userFlow: "Verify Aegis app loads correctly",
    steps: [
      { description: `Navigate to ${AEGIS_HF_URL}` },
      {
        description: "Wait for the page to fully load",
        waitUntil: "The page shows text about Medical Image and has a large blue button",
      },
    ],
    assertions: [
      { assertion: "You can see text about Aegis or Medical Image on the page" },
      { assertion: "You can see an image upload area or a dropzone for uploading files" },
      { assertion: "You can see a large blue or primary colored button on the page" },
    ],
    test,
    expect,
  });
});

// ─────────────────────────────────────────────────────────────────
// Test 2 — Upload image and run de-identification (hybrid approach)
// Uses native Playwright for file upload, Passmark for everything else
// ─────────────────────────────────────────────────────────────────

test("Upload image and verify de-identification runs", async ({ page }) => {
  test.setTimeout(180_000);

  // Navigate with Passmark
  await runSteps({
    page,
    userFlow: "Load Aegis app",
    steps: [
      { description: `Navigate to ${AEGIS_HF_URL}` },
      {
        description: "Wait for page to load",
        waitUntil: "The page shows text about Medical Image and has a large blue button",
      },
    ],
    assertions: [{ assertion: "You can see an image upload area on the page" }],
    test,
    expect,
  });

  // Native Playwright file upload (Gradio hidden input)
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles(TEST_IMAGE);
  await page.waitForTimeout(2000);

  // Click button and verify with Passmark
  await runSteps({
    page,
    userFlow: "Run de-identification",
    steps: [
      {
        description: "Click the large blue or primary colored button below the image upload area",
        waitUntil: "A report or table appears on the page with words like REDACTED or PRESERVED or regions detected",
      },
    ],
    assertions: [
      {
        assertion:
          "You can see text on the page mentioning 'Total text regions detected' or 'PHI regions redacted' or 'REDACTED'",
      },
      {
        assertion:
          "You can see an output image on the right side of the page",
      },
    ],
    test,
    expect,
  });
});

// ─────────────────────────────────────────────────────────────────
// Test 3 — Verify tabs switch between Redacted and Annotated views
// ─────────────────────────────────────────────────────────────────

test("Switch between Redacted and Annotated tabs", async ({ page }) => {
  test.setTimeout(180_000);

  // Navigate and upload
  await runSteps({
    page,
    userFlow: "Load Aegis app",
    steps: [
      { description: `Navigate to ${AEGIS_HF_URL}` },
      {
        description: "Wait for page to load",
        waitUntil: "The page shows text about Medical Image and has a large blue button",
      },
    ],
    assertions: [{ assertion: "You can see an image upload area on the page" }],
    test,
    expect,
  });

  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles(TEST_IMAGE);
  await page.waitForTimeout(2000);

  // Run and switch tabs
  await runSteps({
    page,
    userFlow: "De-identify and switch tabs",
    steps: [
      {
        description: "Click the large blue or primary colored button below the image upload area",
        waitUntil: "A report or table appears on the page with detection details",
      },
      {
        description: "Click on the tab labeled 'Annotated'",
        waitUntil: "An image with colored bounding boxes or overlays is visible",
      },
      {
        description: "Click on the tab labeled 'Redacted'",
        waitUntil: "The redacted output image is visible",
      },
    ],
    assertions: [
      {
        assertion:
          "You can see tabs labeled Redacted and Annotated and an image is shown under the selected tab",
      },
    ],
    test,
    expect,
  });
});

// ─────────────────────────────────────────────────────────────────
// Test 4 — Empty state: clicking de-identify without upload
// ─────────────────────────────────────────────────────────────────

test("Shows warning when no image is uploaded", async ({ page }) => {
  test.setTimeout(120_000);

  await runSteps({
    page,
    userFlow: "Attempt de-identification without uploading an image",
    steps: [
      { description: `Navigate to ${AEGIS_HF_URL}` },
      {
        description: "Wait for the page to fully load",
        waitUntil: "The page shows text about Medical Image and has a large blue button",
      },
      {
        description:
          "Click the large blue or primary colored button without uploading any image",
      },
    ],
    assertions: [
      {
        assertion:
          "You can see a warning message about uploading an image, or no output image is produced, or an error is shown",
      },
    ],
    test,
    expect,
  });
});

// ─────────────────────────────────────────────────────────────────
// Test 5 — Report table contains expected columns
// ─────────────────────────────────────────────────────────────────

test("De-identification report has expected structure", async ({ page }) => {
  test.setTimeout(180_000);

  // Navigate and upload
  await runSteps({
    page,
    userFlow: "Load Aegis app",
    steps: [
      { description: `Navigate to ${AEGIS_HF_URL}` },
      {
        description: "Wait for page to load",
        waitUntil: "The page shows text about Medical Image and has a large blue button",
      },
    ],
    assertions: [{ assertion: "You can see an image upload area on the page" }],
    test,
    expect,
  });

  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles(TEST_IMAGE);
  await page.waitForTimeout(2000);

  // Verify report structure
  await runSteps({
    page,
    userFlow: "Verify report format",
    steps: [
      {
        description: "Click the large blue or primary colored button below the image upload area",
        waitUntil: "A report or table appears on the page showing detection details",
      },
    ],
    assertions: [
      {
        assertion:
          "The report on the page contains a table with columns including Text, Confidence, Classification, and Action",
      },
      {
        assertion:
          "The report mentions REDACTED or PRESERVED for detected text regions",
      },
      {
        assertion:
          "The page mentions EasyOCR or Stanford NER or Aegis somewhere in the report",
      },
    ],
    test,
    expect,
  });
});
