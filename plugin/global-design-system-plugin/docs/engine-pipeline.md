# Engine Pipeline

این سند موتور خروجی HTML و مسیر Sync/Build آن را توضیح می‌دهد. هدف این است که هر Agent بداند موتور از کجا می‌آید، چه قراردادی دارد، HTML چگونه ساخته می‌شود و تغییر آن چه مراحلی دارد.

---

## 1. منبع Canonical

منبع رسمی موتور:

```text
<workspace>/figma-ai/html-generator
```

این پروژه همان موتور Pixel-Perfect است. مخزن قدیمی `figma-ai/fig-engine` فقط برای Provenance نگه داشته می‌شود و در Runtime استفاده نمی‌شود.

پلاگین داخل Figma اجرا می‌شود و `.fig` را نمی‌خواند؛ فقط Renderer پروژهٔ HTML Generator را مصرف می‌کند.

---

## 2. مسیرهای Plugin

```text
engines/fig-engine/
├── adapter.ts
├── ENGINE.json
├── VENDOR-FILES.txt
├── vendor/html-generator/
└── dist/fig-engine.bundle.js
```

| فایل | نقش |
|---|---|
| `adapter.ts` | تنها فایل ارتباط Core با Engine |
| `ENGINE.json` | منبع، Version، Commit، Hash، Entryها |
| `VENDOR-FILES.txt` | لیست دقیق 40 فایل Vendor با Hash |
| `vendor/html-generator/` | Import Closure دست‌نخورده از Renderer |
| `dist/fig-engine.bundle.js` | خروجی esbuild با Global Name `FigEngine` |

`code.js` از `engines/fig-engine/dist/fig-engine.bundle.js` + `src/core.js` ساخته می‌شود.

---

## 3. Provenance فعلی

با Sync فعلی:

```text
html-generator : primary renderer
fig-engine     : legacy provenance only
files          : 40 vendored, 0 added, 0 changed, 0 removed
renderer       : pixel-perfect-html-generator
version        : 1.0.0
source commit  : 4b02080
files hash     : 63c4c172135e
```

`tests/engine-source.test.js` وجود Source و تطابق بایت‌به‌بایت فایل‌ها را بررسی می‌کند. اگر Repo همسایه در دسترس نباشد، Drift Test به‌صورت صریح Skip می‌شود.

---

## 4. Contract 1

```js
FigEngine.id
FigEngine.version
FigEngine.contract        // 1
FigEngine.capabilities    // ["frame", "component", "markers", "metadata"]

await FigEngine.exportFrame(node, tokens, options)
await FigEngine.exportComponent(node, tokens, options, classNames?)
```

Core قبل از استفاده بررسی می‌کند:

```js
FigEngine.contract === 1
```

---

## 5. `exportFrame`

خروجی:

```js
{
  engine, version,
  name, width, height,
  bodyHtml, css,
  vars, links, fonts, rtl,
  nodes, assets,
  files,
  components,
  structure,
  notes
}
```

### مراحل داخلی

1. Token Map به Registry تبدیل می‌شود.
2. `convertNodeToIR` درخت Figma را به IR نرمال تبدیل می‌کند.
3. HTML تولید می‌شود.
4. CSS Frame تولید می‌شود.
5. Imageهای بزرگ در صورت نیاز به Asset خارجی تبدیل می‌شوند.
6. Nodeها و Assetها شمارش می‌شوند.
7. Prototype Reactionها به `data-go` تبدیل می‌شوند.
8. Fontهای استفاده‌شده جمع‌آوری می‌شوند.
9. Component Usageها و Structure از IR استخراج می‌شوند.

### Component Markers

HTML Reference می‌تواند روی زیردرخت‌های Component این داده‌ها را داشته باشد:

```text
data-component
data-component-id
data-component-family
data-component-family-id
data-variant-<axis>
data-component-prop-<name>
```

این Markerها Reference را به `components/index.json` و HTML Componentها وصل می‌کنند.

### Structure

`structure` شامل:

```js
{ id, tag, componentId?, componentFamilyId?, variantProperties?, children }
```

- Node ID واقعی Figma دارد.
- Text، Class و Style ندارد.
- برای Pattern Fingerprint استفاده می‌شود.

---

## 6. `exportComponent`

- یک Component یا اولین Variant یک Set را Render می‌کند.
- `classNames` مشترک باعث می‌شود Componentها در یک Build کلاس یکسان نگیرند.
- خروجی شامل HTML، CSS، Vars، Node Count، Files، ClassName و Metadata است.
- Metadata:
  - Component ID/Name
  - Family ID/Name
  - Variant Properties
  - Property Definitions

Core همهٔ Variantها را خودش Loop می‌کند؛ Adapter فقط یک Variant را در هر Call می‌دهد.

---

## 7. گزینه‌های Renderer

Adapter این گزینه‌ها را تنظیم می‌کند:

| Option | مقدار پلاگین | دلیل |
|---|---|---|
| `outputMode` | `pure-css` | خروجی مستقل |
| `useRem` | false | تطابق Pixel با Figma |
| `includeReset` | false | Reset در `refDoc` مدیریت می‌شود |
| `inlineAssets` | true | سپس Assetهای بزرگ خارجی می‌شوند |
| `semanticTags` | true | تگ معنایی برای متن/کنترل |
| `imageScale` | `auto` | خروجی تصویر مناسب |
| `responsive` | false | Reference باید در اندازهٔ طراحی دیده شود |
| `componentDedup` | false | هر Reference باید مستقل باشد |

---

## 8. Pipeline Reference

```text
Figma FRAME
   │
   ▼
Core.refFrame()
   │  withTimeout(30s)
   ▼
FigEngine.exportFrame()
   │
   ├─ bodyHtml
   ├─ css
   ├─ vars
   ├─ files
   ├─ components
   └─ structure
   │
   ▼
refDoc()
   │
   ├─ Standalone: Token CSS استفاده‌شده Inline
   └─ Shared: <link href="../tokens.css">
   │
   ▼
reference/<Frame>.html
```

### Shared Mode

`referenceCssMode` قبل از تولید بررسی می‌کند:

1. `tokens.css` واقعاً تولید می‌شود؟
2. همهٔ `vars` استفاده‌شده در `tokens.css` تعریف شده‌اند؟

اگر یکی برقرار نباشد:

- خروجی به Standalone برمی‌گردد.
- `reference/index.json.cssMode.fallback` دلیل را نگه می‌دارد.

### Standalone Mode

- Tokenهای استفاده‌شده در همان Style Block Inline می‌شوند.
- Reference بدون `tokens.css` قابل نمایش است.
- این حالت پیش‌فرض است.

---

## 9. Timeout و Fallback

Plugin Core:

```js
ENGINE_RENDER_TIMEOUT_MS = 30000
```

- هر Reference و هر Component حداکثر ۳۰ ثانیه.
- Progress قبل و بعد از هر Frame به UI می‌رود.
- بین Frameها Event Loop آزاد می‌شود.
- خطای Engine یا Timeout:
  - Reference: Fallback داخلی محدود
  - Component: Failure صریح در `components/index.json.failed`

Fallback داخلی:

- `nodeHtml` و `frameRef` در Core
- محدودیت 1500 Node و 700000 کاراکتر
- برای Evidence نهایی محدودتر از Engine است
- دلیل در `notes` و Validation می‌ماند

---

## 10. Sync موتور

```bash
npm run sync-engine
npm run sync-engine:build
node scripts/sync-fig-engine.mjs --dry
```

### Entryهای Import Closure

- `src/plugin/converter/index.ts`
- `src/plugin/converter/utils.ts`
- `src/plugin/variables/variable-collector.ts`
- `src/generator/html-generator.ts`
- `src/generator/css-generator.ts`
- `src/shared/component-registry.ts`

Sync فقط Import Closure Runtime را کپی می‌کند.

### رفتار Sync

- Importهای Relative را حل می‌کند.
- فایل جدید را اضافه می‌کند.
- فایل تغییرکرده را می‌نویسد.
- فایل حذف‌شده از Closure را Prune می‌کند.
- External Import ناشناخته را Error می‌دهد.
- Hash و Commit را در `ENGINE.json` می‌نویسد.
- `VENDOR-FILES.txt` را بازتولید می‌کند.

### Pathها

- Source HTML Generator به‌صورت Canonical تنظیم شده است.
- `--html` و `FIG_ENGINE_HTML_GENERATOR` برای Override موجودند.
- `--source` و `FIG_ENGINE_DIR` فقط Provenance قدیمی را کنترل می‌کنند.

---

## 11. Build Plugin

```bash
node scripts/build.mjs
node scripts/build.mjs --assemble-only
node scripts/build.mjs --no-engine
```

### Bundle

Adapter با esbuild:

```text
format: iife
globalName: FigEngine
target: es2019
```

سپس:

```text
code.js = Header + FigEngine Bundle + Core
```

### `--assemble-only`

- Bundle موجود را استفاده می‌کند.
- به esbuild نیاز ندارد.
- این حالت برای تغییر Core سریع‌تر است.

### `--no-engine`

- Core بدون Engine بسته می‌شود.
- Referenceها باید با Fallback داخلی ساخته شوند.
- برای Debug یا محیط بدون esbuild.

---

## 12. Sandbox Rules

`code.js` و `ui.html` نباید شامل این‌ها باشند:

- `import(...)`
- `import.meta`
- Module Export Syntax

Figma Sandbox این‌ها را رد می‌کند. حتی کامنت یا متن شبیه `import (` می‌تواند خطای `SyntaxError: possible import expression rejected` بدهد.

`tests/runtime-static.test.js` این قرارداد را تضمین می‌کند.

---

## 13. تست‌های موتور

| تست | چه چیزی را تضمین می‌کند |
|---|---|
| `engine-source.test.js` | Vendor با Source همسایه یکسان است |
| `figma-mock.test.js` | Render واقعی Frame/Component با Figma Mock |
| `reference-timeout.test.js` | Timeout بدون معطلی عمل می‌کند |
| `golden.test.js` | خروجی Engine در پکیج Golden پایدار است |
| `zip-roundtrip.test.js` | Assetها و خروجی Engine در ZIP سالم می‌مانند |

---

## 14. Update Procedure

هنگام تغییر نسخهٔ HTML Generator:

```bash
node scripts/sync-fig-engine.mjs --dry
node scripts/sync-fig-engine.mjs --build
npm test
```

بعد از Sync:

- `ENGINE.json` را از نظر Commit/Hash ببین.
- `VENDOR-FILES.txt` را از نظر Fileهای اضافه/حذف بررسی کن.
- اگر API Adapter تغییر کرده، `adapter.ts` را به‌روز کن.
- Golden را فقط بعد از بازبینی تغییرات بصری بازتولید کن.
- Real Figma Fixture همچنان برای Acceptance واقعی لازم است.

---

## 15. عیب‌یابی

| نشانه | علت رایج | اقدام |
|---|---|---|
| پلاگین باز نمی‌شود و Import Expression | متن/کد شبیه `import (` در `code.js` | `runtime-static.test.js` و Build مجدد |
| Reference روی یک درصد می‌ماند | Frame بسیار سنگین یا Render طولانی | Progress/Timeout جدید؛ Frame را ساده‌تر کن |
| Fallback در Notes | Engine خطا/Timeout داده | Validation و Component/Frame را بررسی کن |
| Shared به Standalone برگشته | `tokens.css` یا Variable تعریف‌نشده | `cssMode.fallback` را بخوان |
| Engine Drift | Source و Vendor یکی نیستند | `npm run sync-engine:build` |
| Component HTML ندارد | Set معیوب یا Render Failed | `COMPONENT_SET_HAS_ERRORS` و `COMPONENT_HTML_EXPORT_FAILED` |

---

## 16. محدودیت‌ها

- HTML Generator فایل `.fig` نمی‌خواند؛ این Plugin برای محیط داخل Figma است.
- Font Binary از Figma API قابل دریافت نیست.
- Engine Stylesheet مشترک را خودش لینک نمی‌دهد؛ Core این کار را می‌کند.
- Tailwind Output پروژهٔ Pixel-Perfect در این Plugin استفاده نمی‌شود؛ خروجی Plugin روی Pure CSS متمرکز است.
- Static Verify جای Visual Regression را نمی‌گیرد.
