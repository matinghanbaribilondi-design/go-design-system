# Global Design System — Project Context

نسخهٔ سند: 1.0  
وضعیت محصول: `2.3.0-rc.2`
آخرین به‌روزرسانی: 2026-12-22

[تغییرات نسخهٔ ۲٫۳ و حدود اعتبار آزمون‌ها](v2.3-validation.md)

این سند نقطهٔ ورود کامل به پروژه است: محصول چه می‌کند، چرا این‌گونه ساخته شده، داده‌ها چگونه حرکت می‌کنند، هر ماژول چه مسئولیتی دارد، خروجی دقیقاً چیست، چه چیزهایی تست شده‌اند و چه محدودیت‌هایی هنوز باز هستند.

اگر فقط یک سند برای فهم کل پروژه باید خوانده شود، همین سند است. برای جزئیات بیشتر:

- [`logic-reference.md`](logic-reference.md): منطق تابع‌به‌تابع، الگوریتم‌ها، پیام‌ها و Invariantها
- [`engine-pipeline.md`](engine-pipeline.md): موتور HTML، Adapter، Vendor، Sync، Build و Fallback
- [`ui-ux.md`](ui-ux.md): تمام صفحه‌ها، تعامل‌ها، حالت‌ها و Accessibility
- [`operations-testing.md`](operations-testing.md): نصب، Build، تست، Verify، Golden، Benchmark و عیب‌یابی
- [`package-contract.md`](package-contract.md): قرارداد دقیق فایل‌های پکیج
- [`verify-rules.md`](verify-rules.md): کاتالوگ قاعده‌های اعتبارسنجی
- [`glossary.md`](glossary.md): واژه‌نامه

---

## 1. محصول در یک نگاه

**Global Design System** یک پلاگین Figma است که فایل طراحی را می‌خواند و یک پکیج قابل‌مصرف برای انسان و AI Agent تولید می‌کند.

جهت رسمی محصول **یک‌طرفه** است:

```text
Figma / API → Global Design System Package → AI Agent / Developer
```

هیچ Import کامل از پکیج به Figma وجود ندارد. `build` قدیمی فقط یک قابلیت Experimental و محدود به رنگ‌هاست و محصول پشتیبانی‌شده نیست.

### خروجی نهایی چه چیزی است؟

- مقادیر طراحی به‌صورت Token و CSS Variable
- کامپوننت‌ها، Variantها، Instanceها، وابستگی‌ها و Graph قابل‌جست‌وجو
- Reference HTML برای Frameهای انتخاب‌شده
- الگوهای ساختاری مشاهده‌شده با Fingerprint و Evidence
- Index بازیابی هدفمند Context
- قواعد کار AI در `AGENTS.md`، `SKILL.md` و `ai-control.md`، همراه کاتالوگ فشرده `agent/context.json`
- Validation و Verify مستقل
- Manifest با Provenance، Capability، Limitation و Fingerprint فایل‌ها

### مخاطب‌ها

| مخاطب | چیزی که لازم دارد |
|---|---|
| تیم طراحی | استخراج قابل‌ردیابی از Figma و مشاهدهٔ شکاف‌های سیستم |
| توسعه‌دهنده | Token، Component HTML، ساختار و قرارداد فایل |
| AI Agent | مسیر خواندن، Authority، Context Retrieval، محدودیت‌ها و قواعد سخت |
| Maintainer | تست، Provenance، Decision، Verify و مسیر تغییر ایمن |

---

## 2. اصول طراحی سیستم

1. **یک مدل مشترک:** Token Map، Component Graph، Patternها و Reference Index از یک مدل داخلی ساخته می‌شوند، نه از بازخوانی مستقل فایل‌های خروجی.
2. **صداقت داده:** دادهٔ حل‌نشده، Alias شکسته، Variant ناموفق، Font ناموجود و Ambiguity پنهان نمی‌شود.
3. **اولویت Source Fact:** Binding صریح Figma همیشه بر تطبیق بر اساس Value اولویت دارد.
4. **قطعیت:** نام CSS، Fingerprint، ترتیب فایل‌ها و Golden خروجی تا حد امکان مستقل از ترتیب ورودی هستند.
5. **Evidence-first:** هر Pattern، Instance و Validation Finding باید منبع قابل‌ردیابی داشته باشد.
6. **Authority method:** برای مقدار، `tokens.css`؛ برای ساختار Component، Graph و HTML کامپوننت؛ Reference فقط Evidence ترکیب است.
7. **Static ≠ Visual:** Verify قواعد ماشینی را اثبات می‌کند، نه زیبایی یا UX را.

---

## 3. معماری کلان

```text
┌──────────────────────────────────────────────────────────┐
│                       Figma Plugin                       │
│                                                          │
│  ui.html                                                 │
│    Source → References → Build → Download                │
│      │             │           │                         │
│      └──── postMessage ────────┘                         │
│                    │                                     │
│  code.js = Core + Pixel-Perfect HTML Engine              │
│                    │                                     │
│  ┌─────────────────┴─────────────────┐                   │
│  │ core.js                           │                   │
│  │ discover / extract / resolve      │                   │
│  │ validate / generate / package      │                  │
│  └─────────────────┬─────────────────┘                   │
│                    │ FigEngine contract 1                 │
│  ┌─────────────────┴─────────────────┐                   │
│  │ fig-engine adapter                │                   │
│  │ html-generator renderer           │                   │
│  │ SceneNode → IR → HTML/CSS         │                   │
│  └───────────────────────────────────┘                   │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
              Generated Design-System Package
```

### دو نیمهٔ زمان اجرا

1. **Core** (`src/core.js`): خواندن Figma، ساخت مدل، قواعد، خروجی‌ها و اعتبارسنجی.
2. **Engine** (`engines/fig-engine/`): رندر Frame و Component به HTML/CSS.

`code.js` فایل تولیدی نهایی است و از این دو بخش ساخته می‌شود. هرگز مستقیماً ویرایش نمی‌شود.

---

## 4. جریان داده

```text
Figma document
   │
   ├─ discover() ──────────────► DISC: pages, collections, counts, components, steps
   │
   ├─ buildDraft(selection) ───► DRAFT: tokens, styles, components, screens, issues
   │
   ├─ analyze(selection) ──────► MODEL
   │     ├─ dependencies
   │     ├─ icons
   │     ├─ reference frames ──► Engine.exportFrame()
   │     ├─ component HTML ────► Engine.exportComponent()
   │     └─ validation
   │
   └─ gen(MODEL, mode) ────────► enriched model + files + manifest + lint
                                   │
                                   ▼
                         UI chunked file transfer
                                   │
                                   ▼
                            Browser ZIP download
```

### سه شیء حالت اصلی

| شیء | عمر | مسئولیت |
|---|---|---|
| `DISC` | بعد از `discover` | فهرست سبک صفحه‌ها، Collectionها، Componentها و Stepهای UI |
| `DRAFT` | بعد از `buildDraft` | استخراج اولیه و قابل‌استفادهٔ مجدد برای Selection یکسان |
| `MODEL` | بعد از `analyze` | مدل کامل برای تولید پکیج، Validation و Prompt |

جزئیات میدانی این اشیا در [`logic-reference.md`](logic-reference.md) آمده است.

---

## 5. قابلیت‌های اصلی

### 5.1 Token Resolver

- حل Alias چندمرحله‌ای تا مقدار نهایی
- نگه‌داشتن مسیر Alias و شناسه‌های پایدار
- کشف Alias شکسته، چرخه‌ای و مقدار نامعتبر
- ثبت مقدار تمام Modeها
- تفکیک Binding صریح از تطبیق بر اساس Value
- ثبت Ambiguity برای رنگ‌های هم‌مقدار
- تولید `metadata/token-map.json`
- تولید `tokens.css` و `tokens.md` از همان محاسبه

### 5.2 Component Graph

- کامپوننت‌ها از صفحه‌های انتخابی و وابستگی‌های مرتبط، با امکان انتخاب همهٔ صفحات
- همهٔ Variantهای Component Set
- Instanceهای واقعی مشاهده‌شده در Referenceها
- Tokenهای Bound
- وابستگی‌های تودرتو: `resolved` / `missing` / `external`
- وضعیت استخراج: `extracted` / `partial` / `failed`
- پوشش Source / Exported / Failed
- Pointer به Reference Index بدون Duplicate

### 5.3 Reference Evidence

- هر Frame انتخاب‌شده ⇢ یک HTML مستقل با نام خود Frame
- Frame داخل Frame به‌عنوان Reference جدا ارائه نمی‌شود
- Sectionها وارد می‌شوند اما خودشان Reference نمی‌شوند
- Shared CSS پیش‌فرض رابط
- Shared CSS اختیاری با لینک `../tokens.css`
- Fallback صریح اگر Shared قابل‌اتکا نباشد
- Timeout ۳۰ ثانیه برای هر Render
- Fallback داخلی محدود اگر Engine شکست بخورد
- `reference/index.json` منبع Canonical متادیتای Reference

### 5.4 Pattern Extraction

- گروه‌بندی Referenceها پیش از شمارش Pattern
- ساختار نرمال HTML: Tag، Component Family و ترتیب فرزندان
- حذف Text، Class تولیدی، Style، Node ID و Variant Value از Fingerprint
- Evidence به‌صورت Reference، Node ID و Path
- Exceptions: Viewport و Component Variant
- وضعیت فقط `Observed`
- هیچ نام معنایی مانند Card یا Form حدس زده نمی‌شود

### 5.5 Contextual Retrieval

`reference/index.json` و Graph به Agent اجازه می‌دهند:

- فقط Reference مرتبط را باز کند
- بر اساس صفحه، نام، اندازه، Pattern، Component، Variant یا Token فیلتر کند
- وابستگی‌های لازم را ببیند
- Linkهای Resolved را دنبال کند
- CSS Mode را بداند
- به Visual Evidence به‌عنوان ترکیب نگاه کند، نه منبع مقدار

### 5.6 Validation و Verify

دو سطح مستقل:

1. **Package Validation:** داخل تولید و با `lintPackage`
2. **Offline Verification:** با `scripts/verify.mjs`

سطح دوم دو Mode دارد:

```bash
node scripts/verify.mjs package <package-dir>
node scripts/verify.mjs ui <ui-dir> --package <package-dir>
```

UI Mode قواعد زیر را بررسی می‌کند:

- Literal ممنوع
- Token ناموجود
- Variant نامعتبر
- Mode پشتیبانی‌نشده
- Asset یا Link محلی گم‌شده
- CSS خراب

Static Verify ادعای اثبات Visual Similarity یا UX ندارد.

### 5.7 Creative Control

شش سطح UI روی مدل داخلی ۰–۱۰:

| UI | نام | آزادی خلاقیت | Internal |
|---|---|---:|---:|
| 0 | Strict | 0% | 0 |
| 1 | Conservative | 20% | 2 |
| 2 | Balanced | 40% | 5 |
| 3 | Creative | 60% | 7 |
| 4 | Advanced Creative | 80% | 9 |
| 5 | Open | 100% | 10 |

درصدها میزان Exploration هستند، نه احتمال رعایت قواعد. Hard Constraintها در همهٔ سطوح اجباری‌اند.

---

## 6. موتور HTML

### منبع Canonical

منبع رسمی موتور، پروژهٔ **Pixel-Perfect `html-generator`** در مخزن همسایهٔ `figma-ai` است. مخزن قدیمی `fig-engine` فقط Provenance است.

### Contract 1

```js
FigEngine.contract
FigEngine.exportFrame(node, tokens, options)
FigEngine.exportComponent(node, tokens, options, classNames?)
```

`exportFrame` برمی‌گرداند:

- `bodyHtml` و `css`
- `vars`، `fonts` و `links`
- `components` و `structure`
- `files` برای Assetهای خارجی‌شده

`exportComponent` علاوه بر آن `className` و `metadata` می‌دهد.

### زمان‌بندی و پایداری

- هر Reference/Component حداکثر ۳۰ ثانیه
- Progress هر Reference به UI می‌رود
- Timeout باعث قفل‌شدن Build نمی‌شود
- Reference در صورت خطای Engine با Renderer داخلی محدود Fallback می‌شود
- Component ناموفق به‌صورت صریح Failed ثبت می‌شود

جزئیات کامل در [`engine-pipeline.md`](engine-pipeline.md).

---

## 7. UI/UX در یک نگاه

چهار مرحله:

```text
1 Source → 2 References → 3 Build → 4 Download
```

### Source

- انتخاب صفحه‌ها
- انتخاب گروه‌های Asset: Tokenها، Styleها، Iconها
- جست‌وجو
- Recommended / Select all
- Creativity Slider شش‌سطحی

### References

- فهرست Frameهای اصلی
- Search
- Select all / Recommended / None
- Reload زنده
- Preview تنبل
- Full View با Fit / 100% و Scroll دو محوره
- انتخاب Standalone یا Shared CSS

### Build

- Progress Ring
- پنج Task
- Label دقیق مرحله
- Progress هر Reference
- Error صریح در صورت شکست

### Download

- فایل‌ها گروه‌بندی‌شده
- نوع و اندازه
- Download ZIP بدون وابستگی خارجی
- Build again

جزئیات تعامل و Accessibility در [`ui-ux.md`](ui-ux.md).

---

## 8. قرارداد پکیج

Modeهای تولید:

| Mode | فایل در Golden | کاربرد |
|---|---:|---|
| `minimal` | 8 | حداقل Context و راهنمای Agent |
| `standard` | 18 | پکیج متعارف و راهنماهای تخصصی |
| `full` | 27 | Metadata، Manifest و Verify مستقل |
| `agent` | 28 | Rule IDهای ماشینی |

UI همیشه `full` می‌خواهد. تعداد واقعی با Component و Reference بیشتر می‌شود.

### فایل‌های کلیدی

| فایل | Authority |
|---|---|
| `tokens.css` | تنها منبع مقدار |
| `design.md` | توصیف سیستم، قواعد و Project Context |
| `SKILL.md` | Workflow و Retrieval |
| `AGENTS.md` | دستورالعمل اجرایی پیش‌بررسی، بازاستفاده و تحویل |
| `agent/context.json` | وضعیت سلامت و کاتالوگ فشردهٔ رفرنس‌ها و Variantها |
| `ai-control.md` | سطح آزادی و قواعد سخت |
| `components/index.json` | Graph، Pattern، Pointer به Reference |
| `reference/index.json` | Metadata و Evidence Reference |
| `metadata/token-map.json` | Token Canonical |
| `manifest.json` | Provenance، Capability، Limitation، Fingerprint |
| `validation.md` / `validation-report.json` | یافته‌های Source و Package |

`content.md` بخشی از Default نیست. Context محصول در Project Context فایل `design.md` باقی می‌ماند.

قرارداد فایل‌به‌فایل در [`package-contract.md`](package-contract.md).

---

## 9. Manifest و قطعیت

`manifest.json` شامل:

- نسخه Generator
- `fileKey` فقط اگر واقعاً در دسترس باشد؛ در غیر این صورت `null`
- Scope صفحه‌ها و Collectionها
- Capability و Coverage
- External Font/Component Dependency
- Assetهای بسته‌بندی‌شده
- Limitations
- Validation Report Path
- Fingerprint خروجی‌ها

Fingerprint از `fnv1a32-dual+length` استفاده می‌کند.

استثناهای اعلام‌شده:

- `manifest.json`: Self-reference
- `metadata.json`: شامل `generatedAt`

بنابراین Manifest برای فایل‌های Deterministic پایدار است.

---

## 10. امنیت، حریم خصوصی و مرزهای Runtime

- Plugin `networkAccess` روی `none` است.
- `documentAccess` برابر `dynamic-page` است و صفحه‌ها با `loadAsync` خوانده می‌شوند.
- Source پلاگین داخل Sandbox فیگما اجرا می‌شود.
- `code.js` نباید Dynamic Import، `import.meta` یا Module Export داشته باشد؛ تست Runtime این را تضمین می‌کند.
- Referenceهای تولیدی می‌توانند از Google Fonts به‌صورت وابستگی خارجی استفاده کنند؛ در نسخهٔ آزمایشی ۲٫۳ امکان افزودن دستی WOFF2 با تأیید کاربر وجود دارد.
- هیچ Secret، Credential یا URL شخصی نباید داخل مستندات یا پکیج قرار بگیرد.

---

## 11. وضعیت تصمیم‌های معماری

| تصمیم | وضعیت |
|---|---|
| D1 Export یک‌طرفه | تأیید و پیاده‌سازی شد |
| D2 شش سطح خلاقیت | تأیید و پیاده‌سازی شد |
| D3 Standalone + Shared CSS | تأیید و پیاده‌سازی شد |
| D4 `reference/` + Index Canonical | تأیید و پیاده‌سازی شد |
| D5 Schema فقط در پکیج توسعه | تأیید و پیاده‌سازی شد |
| D6 `content.md` خارج از Default | تأیید و پیاده‌سازی شد |
| D7 قرارداد فونت و مجوز Asset | فهرست و کنترل‌های فنی پیاده‌سازی شده‌اند. تأیید حقوقی مستقل انجام نشده است. |

جزئیات و اثر مهاجرت در [`v2-architecture-decisions.md`](v2-architecture-decisions.md).

---

## 12. آنچه هنوز Blocked است

1. **Real Figma Fixture:** فایل ناشناس‌شده و مجاز برای Acceptance واقعی وجود ندارد.
2. **AI Effectiveness Results:** Contract و Evaluator آماده‌اند، اما Artifact سه حالت و Human Review ندارند.
3. **D7:** قرارداد عمومی مجوز فونت و دارایی پیشنهادی است. در ۲٫۳ فقط تأیید کاربر برای فایل WOFF2 انتخابی ثبت می‌شود.
4. **Component JSON مستقل:** Graph موجود است، اما مسیر فایل مستقل هر Component تأیید نشده.
5. **Validation Path نهایی:** گزارش در ریشه تولید می‌شود، انتقال به Metadata تأیید نشده.
6. **Legacy Cleanup:** `reference-engine` و Renderer داخلی Fallback هنوز به‌عنوان مسیرهای پشتیبان نگه داشته شده‌اند.

وضعیت دقیق در [`v2.0-acceptance-checklist.md`](v2.0-acceptance-checklist.md).

---

## 13. تست و کیفیت

فرمان اصلی:

```bash
npm test
```

پوشش فعلی:

- 57 تست Core
- Figma Mock
- UI Static Contract
- Runtime Sandbox Contract
- Engine Source Drift
- Reference Timeout
- Golden 18 فایل
- Package Verify + Schema
- UI Verify
- ZIP Round-trip 29 فایل
- AI Benchmark Evaluator Contract
- Docs Consistency

جزئیات فرمان‌ها و تفسیر نتایج در [`operations-testing.md`](operations-testing.md).

---

## 14. نقشهٔ کد

```text
manifest.json          Manifest پلاگین Figma
ui.html                کل UI، Slider، Preview، Progress و ZIP
src/core.js            Core کامل
code.js                خروجی Build؛ ویرایش نشود

engines/fig-engine/
  adapter.ts           Contract 1 implementation
  ENGINE.json          Provenance
  VENDOR-FILES.txt     لیست دقیق Vendor
  vendor/              Pixel-Perfect html-generator
  dist/                Bundle تولیدی

scripts/
  build.mjs            Bundle + Assembly
  sync-fig-engine.mjs  Sync موتور
  verify.mjs           Package/UI Verify
  update-golden.mjs    Golden update
  benchmark.mjs        Performance
  benchmark-ai.mjs     AI benchmark evaluator

schemas/               هشت Schema توسعه
tests/                 تست‌ها و Fixtureها
docs/                  مستندات
benchmark/ai/          Benchmark Contract
```

---

## 15. راهنمای تغییر ایمن

| اگر می‌خواهی… | فایل اصلی | تست لازم |
|---|---|---|
| منطق Token را عوض کنی | `src/core.js` | `tests/core.test.js` |
| UI را عوض کنی | `ui.html` | `ui-static.test.js` + Browser |
| موتور را به‌روز کنی | Source HTML Generator → Sync | `engine-source.test.js` + Mock + Golden |
| خروجی پکیج را عوض کنی | `src/core.js` | Golden + Verify + Package Contract |
| Rule جدید Verify اضافه کنی | `scripts/verify.mjs` | `verify.test.js` / `verify-ui.test.js` + `verify-rules.md` |
| Schema را عوض کنی | `schemas/` | `verify.test.js` + docs consistency |
| تصمیم معماری را عوض کنی | Decision Report | Checklist + Traceability + migration tests |

### قاعدهٔ طلایی

`src/core.js` را ویرایش کن، `code.js` را هرگز. سپس:

```bash
node scripts/build.mjs --assemble-only
npm test
```

اگر قرارداد خروجی عوض شد، Golden را فقط پس از بازبینی Diff بازتولید کن:

```bash
node scripts/update-golden.mjs
```
