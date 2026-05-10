# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: aegis-deidentify.spec.ts >> Aegis app loads with correct UI elements
- Location: tests/aegis-deidentify.spec.ts:23:5

# Error details

```
Error: The screenshot shows a dark-themed interface where the primary action button '🛡️ De-identify Image' (ref=e55 in the snapshot) is styled with a dark background that blends into the page theme, rather than being a large blue or primary-colored button. While there is a small blue underline on the 'Redacted' tab, there is no large blue button visible.

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e7]:
        - generic [ref=e11]:
          - heading "🛡️ Aegis — Medical Image De-identification" [level=1] [ref=e12]
          - paragraph [ref=e13]:
            - text: Upload a medical image
            - strong [ref=e14]: (JPEG/PNG)
            - text: containing burnt-in Protected Health Information (PHI) such as patient names, dates, hospital names, or IDs.
          - paragraph [ref=e15]:
            - text: Aegis detects and redacts PHI using a
            - strong [ref=e16]: 3-layer classification pipeline
            - text: ":"
          - list [ref=e17]:
            - listitem [ref=e18]:
              - strong [ref=e19]: Clinical Allowlist
              - text: — device manufacturers, imaging modes (preserved)
            - listitem [ref=e20]:
              - strong [ref=e21]: PHI Heuristics
              - text: — date-ID combos, hospital names (redacted)
            - listitem [ref=e22]:
              - strong [ref=e23]: Stanford NER Model
              - text: — semantic PHI classification with F1 ≥ 97.9% (redacted)
          - paragraph [ref=e24]:
            - text: Clinical measurements, probe IDs, and technical annotations are
            - strong [ref=e25]: preserved
            - text: .
          - paragraph [ref=e26]:
            - text: 🔗
            - link "GitHub Repository" [ref=e27] [cursor=pointer]:
              - /url: https://github.com/lakshmi-mahabaleshwara/aegis
            - text: · 📄 DICOM PS3.15 & HIPAA Safe Harbor compliant
        - generic [ref=e28]:
          - generic [ref=e29]:
            - paragraph [ref=e34]:
              - strong [ref=e35]: 📤 INPUT
            - generic [ref=e36]:
              - generic:
                - generic:
                  - img
                - text: Image
              - generic [ref=e37]:
                - button "Drop an image file here to upload" [ref=e40] [cursor=pointer]:
                  - generic [ref=e41]:
                    - text: Drop Image Here
                    - generic [ref=e42]: "- or -"
                    - text: Click to Upload
                - generic [ref=e43]:
                  - button "Upload file" [ref=e44] [cursor=pointer]:
                    - img [ref=e45]
                  - button "Capture from camera" [ref=e48] [cursor=pointer]:
                    - img [ref=e49]
                  - button "Paste from clipboard" [ref=e52] [cursor=pointer]:
                    - img [ref=e53]
            - button "🛡️ De-identify Image" [ref=e55] [cursor=pointer]
          - generic [ref=e56]:
            - paragraph [ref=e61]:
              - strong [ref=e62]: 🔒 OUTPUT
            - generic [ref=e63]:
              - generic [ref=e64]:
                - generic [ref=e65]:
                  - button [ref=e66] [cursor=pointer]: 🔒 Redacted
                  - button [ref=e67] [cursor=pointer]: 🔍 Annotated
                - tablist [ref=e68]:
                  - tab "🔒 Redacted" [selected] [ref=e69] [cursor=pointer]
                  - tab "🔍 Annotated" [ref=e70] [cursor=pointer]
              - tabpanel [ref=e71]:
                - generic [ref=e73]:
                  - generic:
                    - generic:
                      - img
                  - generic "Empty value" [ref=e74]:
                    - img [ref=e76]
        - separator [ref=e84]
        - paragraph [ref=e89]:
          - emphasis [ref=e90]: Upload an image and click the button above to see the de-identification report.
        - generic [ref=e94]:
          - separator [ref=e95]
          - paragraph [ref=e96]:
            - text: Built with
            - link "Aegis" [ref=e97] [cursor=pointer]:
              - /url: https://github.com/lakshmi-mahabaleshwara/aegis
            - text: ·
            - link "MONAI" [ref=e98] [cursor=pointer]:
              - /url: https://monai.io/
            - text: ·
            - link "Stanford NER" [ref=e99] [cursor=pointer]:
              - /url: https://huggingface.co/StanfordAIMI/stanford-deidentifier-base
            - text: ·
            - link "EasyOCR" [ref=e100] [cursor=pointer]:
              - /url: https://github.com/JaidedAI/EasyOCR
          - paragraph [ref=e101]: © 2026 Lakshmi Mahabaleshwara · Apache 2.0
      - generic [ref=e102]:
        - button "Use via API logo" [ref=e103] [cursor=pointer]:
          - text: Use via API
          - img "logo" [ref=e104]
        - generic [ref=e105]: ·
        - link "Built with Gradio logo" [ref=e106] [cursor=pointer]:
          - /url: https://gradio.app
          - text: Built with Gradio
          - img "logo" [ref=e107]
        - generic [ref=e108]: ·
        - button "Settings Settings" [ref=e109] [cursor=pointer]:
          - text: Settings
          - img "Settings" [ref=e110]
  - generic [ref=e112]:
    - generic [ref=e113]:
      - img [ref=e114]
      - link "lakshmi-mahabaleshwara" [ref=e115] [cursor=pointer]:
        - /url: https://huggingface.co/lakshmi-mahabaleshwara
      - generic [ref=e116]: /
      - link "aegis-medical-image-deidentification" [ref=e117] [cursor=pointer]:
        - /url: https://huggingface.co/spaces/lakshmi-mahabaleshwara/aegis-medical-image-deidentification
      - link "0" [ref=e118] [cursor=pointer]:
        - /url: https://huggingface.co/spaces/lakshmi-mahabaleshwara/aegis-medical-image-deidentification
        - img [ref=e119]
        - paragraph [ref=e121]: "0"
    - img [ref=e123] [cursor=pointer]
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | import { runSteps, configure } from "passmark";
  3   | import "dotenv/config";
  4   | 
  5   | configure({ ai: { gateway: "openrouter" } });
  6   | 
  7   | /**
  8   |  * Aegis Medical Image De-identification — Passmark Test Suite
  9   |  *
  10  |  * Tests the Aegis Gradio app deployed on Hugging Face Spaces.
  11  |  */
  12  | 
  13  | const AEGIS_HF_URL =
  14  |   process.env.AEGIS_HF_URL ||
  15  |   "https://lakshmi-mahabaleshwara-aegis-medical-image-deide-49497fa.hf.space";
  16  | 
  17  | const TEST_IMAGE = "tests/fixtures/test_abdomen_1.png";
  18  | 
  19  | // ─────────────────────────────────────────────────────────────────
  20  | // Test 1 — Page loads and key UI elements are visible
  21  | // ─────────────────────────────────────────────────────────────────
  22  | 
  23  | test("Aegis app loads with correct UI elements", async ({ page }) => {
  24  |   test.setTimeout(300_000);
  25  | 
> 26  |   await runSteps({
      |   ^ Error: The screenshot shows a dark-themed interface where the primary action button '🛡️ De-identify Image' (ref=e55 in the snapshot) is styled with a dark background that blends into the page theme, rather than being a large blue or primary-colored button. While there is a small blue underline on the 'Redacted' tab, there is no large blue button visible.
  27  |     page,
  28  |     userFlow: "Verify Aegis app loads correctly",
  29  |     steps: [
  30  |       { description: `Navigate to ${AEGIS_HF_URL}` },
  31  |       {
  32  |         description: "Wait for the page to fully load",
  33  |         waitUntil: "The page shows text about Medical Image and has a large blue button",
  34  |       },
  35  |     ],
  36  |     assertions: [
  37  |       { assertion: "You can see text about Aegis or Medical Image on the page" },
  38  |       { assertion: "You can see an image upload area or a dropzone for uploading files" },
  39  |       { assertion: "You can see a large blue or primary colored button on the page" },
  40  |     ],
  41  |     test,
  42  |     expect,
  43  |   });
  44  | });
  45  | 
  46  | // ─────────────────────────────────────────────────────────────────
  47  | // Test 2 — Upload image and run de-identification (hybrid approach)
  48  | // Uses native Playwright for file upload, Passmark for everything else
  49  | // ─────────────────────────────────────────────────────────────────
  50  | 
  51  | test("Upload image and verify de-identification runs", async ({ page }) => {
  52  |   test.setTimeout(300_000);
  53  | 
  54  |   // Navigate with Passmark
  55  |   await runSteps({
  56  |     page,
  57  |     userFlow: "Load Aegis app",
  58  |     steps: [
  59  |       { description: `Navigate to ${AEGIS_HF_URL}` },
  60  |       {
  61  |         description: "Wait for page to load",
  62  |         waitUntil: "The page shows text about Medical Image and has a large blue button",
  63  |       },
  64  |     ],
  65  |     assertions: [{ assertion: "You can see an image upload area on the page" }],
  66  |     test,
  67  |     expect,
  68  |   });
  69  | 
  70  |   // Native Playwright file upload (Gradio hidden input)
  71  |   const fileInput = page.locator('input[type="file"]');
  72  |   await fileInput.setInputFiles(TEST_IMAGE);
  73  |   await page.waitForTimeout(2000);
  74  | 
  75  |   // Click button and verify with Passmark
  76  |   await runSteps({
  77  |     page,
  78  |     userFlow: "Run de-identification",
  79  |     steps: [
  80  |       {
  81  |         description: "Click the large blue or primary colored button below the image upload area",
  82  |         waitUntil: "A report or table appears on the page with words like REDACTED or PRESERVED or regions detected",
  83  |       },
  84  |     ],
  85  |     assertions: [
  86  |       {
  87  |         assertion:
  88  |           "You can see text on the page mentioning 'Total text regions detected' or 'PHI regions redacted' or 'REDACTED'",
  89  |       },
  90  |       {
  91  |         assertion:
  92  |           "You can see an output image on the right side of the page",
  93  |       },
  94  |     ],
  95  |     test,
  96  |     expect,
  97  |   });
  98  | });
  99  | 
  100 | // ─────────────────────────────────────────────────────────────────
  101 | // Test 3 — Verify tabs switch between Redacted and Annotated views
  102 | // ─────────────────────────────────────────────────────────────────
  103 | 
  104 | test("Switch between Redacted and Annotated tabs", async ({ page }) => {
  105 |   test.setTimeout(300_000);
  106 | 
  107 |   // Navigate and upload
  108 |   await runSteps({
  109 |     page,
  110 |     userFlow: "Load Aegis app",
  111 |     steps: [
  112 |       { description: `Navigate to ${AEGIS_HF_URL}` },
  113 |       {
  114 |         description: "Wait for page to load",
  115 |         waitUntil: "The page shows text about Medical Image and has a large blue button",
  116 |       },
  117 |     ],
  118 |     assertions: [{ assertion: "You can see an image upload area on the page" }],
  119 |     test,
  120 |     expect,
  121 |   });
  122 | 
  123 |   const fileInput = page.locator('input[type="file"]');
  124 |   await fileInput.setInputFiles(TEST_IMAGE);
  125 |   await page.waitForTimeout(2000);
  126 | 
```