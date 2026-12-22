# Operations & Testing

این سند روش اجرا، ساخت، تست، اعتبارسنجی، به‌روزرسانی موتور و عیب‌یابی پروژه است. برای هر Agent، این سند مسیر «از تغییر تا اثبات» را مشخص می‌کند.

---

## 1. پیش‌نیازها

- Node.js و npm
- Figma Desktop برای اجرای Plugin
- esbuild فقط برای ساخت مجدد Bundle موتور

```bash
npm install
```

`npm install` برای استفادهٔ عادی و `--assemble-only` لازم نیست.

---

## 2. اجرای پلاگین در Figma

1. Figma Desktop
2. Plugins → Development → Import plugin from manifest
3. انتخاب `manifest.json`
4. اجرای Global Design System

`code.js` و `ui.html` آماده‌اند؛ اجرا نیاز به Dev Server ندارد.

---

## 3. فرمان‌های اصلی

| فرمان | کار |
|---|---|
| `node scripts/build.mjs` | Build موتور + Assembly |
| `node scripts/build.mjs --assemble-only` | استفاده از Bundle موجود |
| `node scripts/build.mjs --no-engine` | Core بدون Engine |
| `npm run sync-engine` | Sync فایل‌های موتور |
| `npm run sync-engine:build` | Sync + Build کامل |
| `npm test` | تمام Suiteها |
| `npm run verify` | Verify پکیج |
| `npm run verify:ui` | Verify UI |
| `npm run golden` | بازتولید Golden پس از بازبینی |
| `npm run benchmark` | Benchmark کارایی |
| `npm run benchmark:ai` | Evaluator تعریف‌شدهٔ Benchmark AI |

---

## 4. Build

```bash
node scripts/build.mjs
```

خروجی:

- `engines/fig-engine/dist/fig-engine.bundle.js`
- `code.js`

### قانون

`code.js` را دستی ویرایش نکن. منبع تغییر:

- `src/core.js`
- `engines/fig-engine/adapter.ts`
- `ui.html`

سپس Build.

### بررسی Syntax و Runtime

```bash
node --check code.js
node tests/runtime-static.test.js
```

Runtime Test نباید `import(`، `import.meta` یا Module Export پیدا کند.

---

## 5. Sync موتور Pixel-Perfect

```bash
node scripts/sync-fig-engine.mjs --dry
npm run sync-engine:build
```

### Dry Run

نمایش:

- تعداد فایل Vendor
- Added / Changed / Removed
- Sourceهای اصلی و Provenance

### بعد از Sync

```bash
node tests/engine-source.test.js
node tests/figma-mock.test.js
```

`engine-source.test.js` تطابق بایت‌به‌بایت Vendor با Source را بررسی می‌کند. اگر Source Checkout موجود نباشد، تست صریحاً Skip می‌شود.

### تغییر API

اگر API پروژهٔ HTML Generator تغییر کرد:

1. `adapter.ts` را اصلاح کن.
2. Contract را در صورت شکستن افزایش بده.
3. `contract` را در Adapter و Core یکسان نگه دار.
4. تست‌های Mock و Golden را اجرا کن.

---

## 6. تست کامل

```bash
npm test
```

Suiteها به ترتیب:

| فایل | تمرکز |
|---|---|
| `tests/core.test.js` | منطق خالص، Token، Graph، Pattern، Reference، Content |
| `tests/figma-mock.test.js` | Pipeline با Figma API شبیه‌سازی‌شده |
| `tests/ui-static.test.js` | قرارداد UI: Slider شش‌سطحی، CSS Mode، Import ممنوع |
| `tests/runtime-static.test.js` | Sandbox: Dynamic Import و Module Export ممنوع |
| `tests/engine-source.test.js` | Drift موتور از HTML Generator |
| `tests/reference-timeout.test.js` | Timeout Render |
| `tests/golden.test.js` | تطابق بایت‌به‌بایت Golden |
| `tests/verify.test.js` | Schema و Package Verify و Shared CSS |
| `tests/verify-ui.test.js` | ۱۰ خانواده قاعدهٔ UI |
| `tests/zip-roundtrip.test.js` | ZIP واقعی UI، CRC، Asset و Verify |
| `tests/benchmark-ai.test.js` | Evaluator قرارداد Benchmark |
| `tests/docs-consistency.test.js` | هم‌خوانی مستندات، شمارش‌ها و مسیرها |

### نتیجهٔ مرجع

```text
57 core tests passed
figma-mock tests passed
UI static contract tests passed
runtime sandbox contract tests passed
engine source drift tests passed: 40 files
reference timeout tests passed
golden tests passed: 19 files
verify tests passed
verify UI tests passed: 10 rule families
ZIP round-trip passed: 30 files
AI benchmark evaluator tests passed
docs consistency tests passed
```

اعداد باید از خروجی واقعی گرفته شوند، نه حدس.

---

## 7. Verify پکیج

```bash
node scripts/verify.mjs package <package-dir>
```

بررسی می‌کند:

- فایل‌های اجباری
- JSON Syntax
- JSON Schema
- Link/Anchor محلی
- CSS Block
- Token Definition
- Manifest/Token Map
- Component Coverage
- Component Graph
- Pattern Evidence
- Reference Index و Pointer
- Shared CSS
- Manifest Output Fingerprint
- فایل‌های Undeclared

قاعده‌ها در [`verify-rules.md`](verify-rules.md).

---

## 8. Verify UI

```bash
node scripts/verify.mjs ui <ui-dir> --package <package-dir>
```

قواعد:

- `UI_LITERAL_COLOR`
- `UI_LITERAL_SPACING`
- `UI_LITERAL_FONT`
- `UI_LITERAL_SHADOW`
- `UI_TOKEN_UNDEFINED`
- `UI_COMPONENT_UNKNOWN`
- `UI_VARIANT_INVALID`
- `UI_MODE_UNSUPPORTED`
- `UI_ASSET_MISSING`
- `UI_LOCAL_REFERENCE`
- `UI_CSS_MALFORMED`
- `UI_SOURCE_MISSING`
- `UI_PACKAGE_CONTEXT_MISSING`
- `UI_PACKAGE_INVALID`

Input Contract:

- UI Directory شامل HTML/CSS/Assetهای محلی
- Package Directory شامل `tokens.css` و `components/index.json`
- مسیرها ابتدا در UI و سپس در Package حل می‌شوند
- Static Check اثبات Visual Quality نیست

---

## 9. Golden Fixture

مسیر: `tests/fixtures/golden-package`

منبع Fixture: `tests/fixture-golden.js`

ویژگی‌ها:

- Deterministic
- Component Set
- دو Reference
- Dark Mode
- Patterns و Reference Index
- Validation بدون Timestamp در فایل‌های Golden

### اجرا

```bash
node tests/golden.test.js
```

### به‌روزرسانی

فقط پس از بازبینی Diff:

```bash
node scripts/update-golden.mjs
node tests/golden.test.js
node tests/zip-roundtrip.test.js
```

### هشدار

Fixture مصنوعی است. جای Real Figma Fixture را نمی‌گیرد.

---

## 10. ZIP Round-trip

`tests/zip-roundtrip.test.js`:

1. پکیج Full می‌سازد.
2. دو Asset دودویی Reference اضافه می‌کند.
3. تابع ZIP واقعی `ui.html` را در VM اجرا می‌کند.
4. Header، CRC و Entryها را می‌خواند.
5. فایل گمشده/اضافی را بررسی می‌کند.
6. استخراج می‌کند.
7. Package Verify را اجرا می‌کند.
8. فایل‌های Stable را با Golden مقایسه می‌کند.

---

## 11. Package Contract

قرارداد کامل: [`package-contract.md`](package-contract.md)

Modeها:

- minimal
- standard
- full
- agent

UI همیشه Full را درخواست می‌کند.

`content.md` در Default Scope نیست.

---

## 12. Benchmark کارایی

```bash
node scripts/benchmark.mjs 500
```

اندازه‌گیری:

- `patternData`
- `referenceIndexData`
- `gen`
- Package bytes/files

نتیجهٔ Benchmark شاخص کارایی است، نه Acceptance.

---

## 13. AI Effectiveness Benchmark

- Contract: `benchmark/ai/tasks.json`
- Evaluator: `scripts/benchmark-ai.mjs`
- شرایط: `no-package`، `current`، `updated`
- ۶ Task ثابت
- Metrics:
  - Literal
  - Missing Token
  - Invalid Variant
  - Unsupported Mode
  - Missing Asset
  - Evidence Retrieval
  - Context Tokens
  - Required Answer Phrases
- Human Review جدا از Model-Assisted Review است.

### اجرا

```bash
node scripts/benchmark-ai.mjs --results <run-dir>
```

اگر Artifact نباشد:

```text
status: blocked
```

هیچ Improvement بدون Artifact و Human Review گزارش نمی‌شود.

---

## 14. Docs Consistency

```bash
node tests/docs-consistency.test.js
```

بررسی می‌کند:

- `code.js` با Core همگام است.
- تعداد تست Core با Checklist هم‌خوان است.
- تعداد Golden با Generator هم‌خوان است.
- Package Contract همهٔ Modeها را پوشش می‌دهد.
- مسیرهای مستندات وجود دارند.
- Rule IDهای Verify مستند شده‌اند.
- docs index همهٔ فایل‌ها را لینک می‌کند.
- Decision Statusها با Checklist هم‌خوان‌اند.
- هیچ مسیر Personal Absolute در مستندات نیست.

---

## 15. Troubleshooting

### Plugin باز نمی‌شود

- `node --check code.js`
- `node tests/runtime-static.test.js`
- وجود `import(` یا `import.meta` در `code.js`
- Build مجدد

### Figma MCP قفل است

اگر ابزار AI-to-Design می‌گوید Session دیگری متصل است، همان Session باید بسته شود. دو Agent نباید هم‌زمان فایل Figma را تغییر دهند.

### Reference طول می‌کشد

- Progress Label هر Reference را ببین.
- سقف ۳۰ ثانیه است.
- Frameهای بزرگ ممکن است Fallback شوند.
- Validation/Notes را بررسی کن.
- اگر تعداد Reference زیاد است، درصد باید بین 80–95 حرکت کند.

### Shared Mode فعال نمی‌شود

`reference/index.json.cssMode`:

- `requested`
- `resolved`
- `active`
- `fallback`

علت معمول: نبود `tokens.css` یا Variable تعریف‌نشده.

### Verify Fingerprint Error

- Manifest ممکن است پس از ویرایش فایل بازتولید نشده باشد.
- `npm test` و Golden را اجرا کن.
- فایل `metadata.json` عمداً Hash نمی‌شود.
- Manifest خودش Self-reference است.

### Component HTML ناموفق

- `COMPONENT_SET_HAS_ERRORS`
- `COMPONENT_HTML_EXPORT_FAILED`
- `coverage.failedVariants`
- Set معیوب را اصلاح کن.

### ZIP ناسازگار

- `node tests/zip-roundtrip.test.js`
- وجود Assetهای Binary
- تعداد Entryها
- CRC
- Golden Compare

---

## 16. Release Checklist

1. `npm test`
2. `node scripts/build.mjs --assemble-only`
3. `node scripts/verify.mjs package tests/fixtures/golden-package`
4. `node scripts/verify.mjs ui tests/fixtures/ui-pass --package tests/fixtures/golden-package`
5. بررسی Golden Diff
6. بررسی Engine Drift
7. بررسی Decisionهای باز
8. بررسی Package Contract
9. بررسی Docs Consistency
10. بررسی فایل‌های Untracked و ممنوع (ZIPهای بزرگ، Secret)

---

## 17. Acceptance واقعی چه چیزی کم دارد؟

- Real Sanitized Figma Fixture
- AI Benchmark Artifact برای سه Condition
- Human Visual Review
- تأیید D7 و Workflow مجوز فونت/Asset
- تعیین مسیر نهایی Component JSON و Validation Report

تا این‌ها آماده نشوند، فقط می‌توان گفت «Suiteها پاس‌اند»، نه «v2.0 کامل پذیرفته شده است».
