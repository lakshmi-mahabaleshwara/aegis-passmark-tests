# 🛡️ Aegis — Passmark Test Suite

AI-powered regression test suite for [Aegis Medical Image De-identification](https://github.com/lakshmi-mahabaleshwara/aegis), built with [Passmark](https://passmark.dev/) + [Playwright](https://playwright.dev/).

Tests the live [Gradio demo](https://huggingface.co/spaces/lakshmi-mahabaleshwara/aegis-medical-image-deidentification) deployed on Hugging Face Spaces.

Built for the [Breaking Apps Hackathon](https://hashnode.com/hackathons/breaking-things) on Hashnode — May 2026.

## What is Aegis?

Aegis is an open-source pipeline that detects and redacts Protected Health Information (PHI) burnt into medical images — patient names, dates, hospital IDs — while preserving clinical measurements and device annotations. Unlike manual tools like 3D Slicer or RadiAnt that require image-by-image editing, Aegis processes entire datasets in batch.

## Test Suite

| Test | What it verifies |
|------|-----------------|
| App loads correctly | Page heading, upload area, and primary button are present |
| Upload and de-identify | Core flow — upload image, run pipeline, get redacted output + report |
| Tab switching | Redacted ↔ Annotated views toggle correctly |
| Empty state | Warning shown when clicking without uploading an image |
| Report structure | Output table has Text, Confidence, Classification, Action columns |

Uses a **hybrid approach** — Passmark for navigation and assertions, native Playwright for file upload (Gradio's hidden `<input type="file">` works more reliably with `setInputFiles` than AI-driven drag-and-drop).

## Test Results

All 5 tests passing ✅

```
Running 5 tests using 1 worker

  ✅ Aegis app loads with correct UI elements
  ✅ Upload image and verify de-identification runs
  ✅ Switch between Redacted and Annotated tabs
  ✅ Shows warning when no image is uploaded
  ✅ De-identification report has expected structure

  5 passed
```

Full HTML report available in [`test-results-report/`](./test-results-report/).

## Setup

```bash
# Install dependencies
npm install

# Install browser
npx playwright install chromium

# Configure API keys
cp .env.example .env
# Edit .env with your OpenRouter or Anthropic + Google keys

# Generate test fixture (or place your own image in tests/fixtures/)
python3 generate_test_image.py
```

## Run Tests

```bash
# All tests
npx playwright test

# Headed mode (watch the browser)
npx playwright test --headed

# Single test
npx playwright test --headed -g "app loads"

# Debug output
PASSMARK_LOG_LEVEL=debug npx playwright test --headed

# View report
npx playwright show-report
```

## Configuration

Create a `.env` file:

```bash
# Option A: OpenRouter (free hackathon credits)
OPENROUTER_API_KEY=sk-or-...

# Option B: Direct API keys
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_GENERATIVE_AI_API_KEY=AIza...

# Aegis app URL
AEGIS_HF_URL=https://lakshmi-mahabaleshwara-aegis-medical-image-deide-49497fa.hf.space
```

## Project Structure

```
aegis-passmark-tests/
├── tests/
│   ├── aegis-deidentify.spec.ts    # Passmark test suite (5 tests)
│   └── fixtures/
│       └── sample_medical_image.png
├── test-results-report/            # Playwright HTML report
├── generate_test_image.py          # Creates synthetic test image with PHI
├── playwright.config.ts
├── package.json
├── .env.example
└── README.md
```

## Key Learnings

- **Passmark + Gradio**: Gradio generates dynamic DOM — Passmark's natural language steps abstract over that nicely. But be specific in descriptions; emojis in button text can confuse the AI matcher.
- **Hybrid pattern**: Use Passmark for navigation/assertions, native Playwright for file uploads. Best of both worlds.
- **OpenRouter gateway**: Configure via `configure({ ai: { gateway: "openrouter" } })` to use free hackathon credits.

## Links

- **Aegis**: [github.com/lakshmi-mahabaleshwara/aegis](https://github.com/lakshmi-mahabaleshwara/aegis)
- **Live Demo**: [HF Space](https://huggingface.co/spaces/lakshmi-mahabaleshwara/aegis-medical-image-deidentification)
- **Passmark**: [passmark.dev](https://passmark.dev/)
- **Hackathon Article**: [Hashnode](https://lakshmi-mahabaleshwara.hashnode.dev/testing-a-medical-image-de-identification-app-with-passmark-how-i-built-and-tested-aegis)

## License

Apache 2.0