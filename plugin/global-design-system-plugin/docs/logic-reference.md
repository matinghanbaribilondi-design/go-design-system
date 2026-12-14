# Logic Reference

این سند منطق داخلی پروژه را در سطحی توضیح می‌دهد که یک Agent بتواند بدون خواندن کل `src/core.js` جریان را بفهمد، تغییر امن بدهد و بداند هر تغیير چه چیزهایی را تحت تأثیر قرار می‌دهد.

منبع حقیقت کد است؛ این سند نقشهٔ ذهنی کد است. اگر بین این سند و کد اختلاف دیده شد، کد و تست‌ها ملاک‌اند و این سند باید اصلاح شود.

---

## 1. فایل‌های منطقی

| فایل | نقش |
|---|---|
| `src/core.js` | تمام منطق Plugin Sandbox و Generator |
| `ui.html` | State Machine رابط، Preview، Progress، ZIP |
| `code.js` | خروجی Build؛ فقط خواندنی |
| `engines/fig-engine/adapter.ts` | لایهٔ رسمی بین Core و HTML Engine |
| `scripts/build.mjs` | ساخت Bundle و Assembly |
| `scripts/verify.mjs` | Package/UI Verification |

---

## 2. Stateهای اصلی

### 2.1 `DISC`

بعد از `discover` ساخته می‌شود:

```js
{
  fileName,
  comps: [
    { id, name, pageId, page, kind, variants, excluded, icon, iconConf }
  ]
}
```

`discover` همچنین به UI می‌فرستد:

- `pages`: id، نام، تعداد Frame/Section، تعداد Component و Recommendation
- `collections`: id، نام، تعداد Mode و تعداد Variable
- `counts`: شمارش Page، Collection، Variable، Style و Component
- `styleList`: Text/Paint/Effect Styleها
- `saved`: آخرین Selection ذخیره‌شده
- `steps`: شش سطح Creativity
- `engine`: وضعیت موتور

### 2.2 `DRAFT`

کلید کش:

```js
DRAFT.key = JSON.stringify([
  pageIds,
  collectionIds,
  categories,
  styles,
  styleIds,
  libStyles,
  componentIds,
  iconRules
])
```

اگر Selection از نظر این کلید یکسان باشد، `analyze` از Draft استفاده می‌کند.

محتوای اصلی:

```js
{
  byId, colById, mk, expand,
  tokens, have,
  styles,
  components,
  screens,
  pagesOut,
  issues,
  cols
}
```

### 2.3 `MODEL`

مدل نهایی برای `gen`:

```js
{
  icons, iconPack, adherence,
  refs, refEmbed, refCss, rootVars,
  fileName, pages,
  tokens, styles, components, screens, collections,
  componentHtml, scope,
  sections, context, contentPack, ctxMode,
  depPolicy, depSummary,
  validation
}
```

`enrichModel(M)` یک‌بار محاسبات مشترک را اضافه می‌کند:

```js
M.enriched = {
  derived,      // Tokenهای استخراج‌شده از Design
  colorGaps,    // رنگ‌های بدون Token
  coverage,     // پوشش Binding در Componentها
  icons,        // خلاصهٔ آیکن‌ها
  screens,      // گروه‌بندی صفحه‌ها
  patterns,     // Patternهای Observed
  references    // Reference Index
}
```

`M.enriched` کش می‌شود. تغییر مدل بعد از اولین Enrich باید آگاهانه باشد.

---

## 3. پیام‌های UI ↔ Core

### UI به Plugin

| Type | payload | نتیجه |
|---|---|---|
| `discover` | — | دادهٔ اولیه و Stepها |
| `frames` | `pageIds`, `counts` | فهرست Frameهای Reference |
| `frame-thumb` | `id`, `size: card/full` | Preview PNG |
| `resize` | `w`, `h`, `commit` | تغییر اندازه و ذخیره |
| `detect` | `sel` | Dependency Plan |
| `analyze` | `sel`, `ctx`, `dd` | مدل و گزارش |
| `generate` | `mode`, `rejected`, `rejInf`, `adherence` | فایل‌های پکیج |
| `prompt` | `opts`, `files` | Prompt متنی |
| `parse-context` | `text` | Context پارس‌شده |
| `build` | `items` | Experimental Color Import |
| `reset` | — | پاک‌کردن Selection ذخیره‌شده |
| `close` | — | بستن پلاگین |

### Plugin به UI

| Type | معنا |
|---|---|
| `discover` | آماده‌شدن Source Step |
| `frames` | فهرست Reference |
| `frame-thumb` | تصویر Preview |
| `progress` | درصد و Label مرحله |
| `analysis` | خلاصه، Validation، Review و گزارش Engine |
| `files-begin` | شروع ارسال پکیج |
| `file` | فایل کامل |
| `file-chunk` | بخش فایل بزرگ‌تر از 600000 کاراکتر |
| `files-done` | پایان فایل‌ها + Lint |
| `built` | نتیجهٔ Experimental Build |
| `prompt-result` | Prompt تولیدشده |
| `context-parsed` | نتیجهٔ Parse Context |
| `error` | خطای مرحله |

---

## 4. Token Logic

### 4.1 `resolve(variable, modeId, byId, colById)`

- تا 25 مرحله Alias را دنبال می‌کند.
- اگر Mode در Variable وجود نداشت، `defaultModeId` Collection را انتخاب می‌کند.
- Variantهای خروجی:
  - `resolved`
  - `unresolved`
  - `circular`
  - `invalid`
- `aliasId` فقط اولین Alias را نگه می‌دارد.
- `chain` نام مسیر و `ids` شناسه‌های مسیر را نگه می‌دارد.

### 4.2 `cssNameMap(tokens)`

- نام پایه: `--` + اجزای نام Figma که Slug می‌شوند.
- گروه‌بندی بر اساس نام پایه.
- برای Collision:
  - Tokenها بر اساس Collection، Figma ID و Name مرتب می‌شوند.
  - پسوند پایدار از Hash Collection + Figma ID ساخته می‌شود.
- `byName` فقط برای نام‌های یکتا پر می‌شود.
- تغییر ترتیب ورودی نباید نام معنایی را تغییر دهد.

### 4.3 `tokensCss`

- Mode اول روی `:root`.
- Modeهای متفاوت در `[data-theme="..."]`.
- Alias به‌شکل `var(--target)` نوشته می‌شود.
- Tokenهای unresolved یا typeهای غیرقابل‌نمایش در CSS تولید نمی‌شوند و در Comment صریح می‌مانند.
- Text Styleها `.text-*` می‌سازند.
- Paint Styleها `--paint-*` و Effect Styleها `--shadow-*`.

### 4.4 `tokenMapData`

خروجی Canonical:

- شناسه و Figma ID
- Name، Type، Collection
- Collection ID و Default Mode
- CSS Variable و وضعیت Emission
- Role و Role Status
- Origin و RequiredBy/UsedBy
- Mode Values، Alias ID/IDs، Chain
- وضعیت کلی

آمار این تابع منبع مشترک Manifest و `tokens.md` است.

---

## 5. Dependency Logic

`planDependencies(components, tokens, have, byId, expand)`:

1. Binding مستقیم Componentها.
2. Aliasهای Tokenهای انتخاب‌شده.
3. Aliasهای بازگشتی با `expand`.
4. Nested Componentهایی که در Selection نیستند.

خروجی:

```js
{ tokenDeps, missing }
```

`applyPolicy` سه سیاست دارد:

- `auto_include`
- `ask`
- `ignore`

Dependency حذف‌شده هرگز بی‌صدا حذف نمی‌شود؛ Warning صریح می‌سازد.

---

## 6. Icon Logic

`iconScore(data, rules)` بر اساس:

- نام Icon/Iconography
- Page یا Path مرتبط با Icon
- اندازهٔ استاندارد
- نسبت مربع
- Vector بودن
- نداشتن Text

امتیاز نهایی بین 0 و 1 است و آستانهٔ Icon برابر `0.55` است.

ورودی‌های Close:

- آیکن‌های بزرگ
- Componentهای دارای متن
- Rectangleهای ساده

`scanFrames` Frameهایی را که اکثر محتوایشان Icon است به‌عنوان Icon Sheet علامت می‌زند تا در Inference صفحه‌ها با محتوای طراحی اشتباه نشوند.

---

## 7. Component Extraction

`extractComponent(node, pageName)`:

1. تشخیص Component Set.
2. خواندن امن `componentPropertyDefinitions`.
3. اگر Getter خطا داد:
   - Propertyها از نام Variantها بازیابی می‌شوند.
   - `COMPONENT_SET_HAS_ERRORS` ثبت می‌شود.
4. پیمایش تمام Variantها برای:
   - Bound Variableها در `boundVariables`، Fill، Stroke و Effect
   - Style IDها
   - Nested Instanceها
5. `defaultComponentVariant`:
   - ابتدا Default اعلام‌شده در Definitions
   - سپس اولین Variant
   - Getter خطادار هرگز Analyze را متوقف نمی‌کند.
6. `componentSpec` برای Variant پیش‌فرض:
   - Layout
   - Padding/Gap
   - Radius
   - Fill/Stroke
   - Text Style

خروجی Component:

- Stable ID
- Figma ID
- Family/Variant metadata
- Properties/States
- Token IDs
- Nested dependencies
- `origin`
- `requiredBy`

### Export همهٔ Variantها

`analyze`:

- همهٔ `COMPONENT_SET.children` را Variant در نظر می‌گیرد.
- Default را از `componentPropertyDefinitions` می‌خواند.
- برای هر Variant `exportComponent` را صدا می‌زند.
- هر Render حداکثر ۳۰ ثانیه.
- Failureها در `componentHtml.failed` و Coverage می‌مانند.

---

## 8. Reference Logic

### 8.1 Frame Selection

`topFrames(page)`:

- Sectionها را در هر عمقی باز می‌کند.
- در اولین FRAME متوقف می‌شود.
- Frame داخل Frame را Reference جدا نمی‌کند.
- Section خودش Reference نیست.

### 8.2 Render

`refFrame(node, ...)`:

1. اگر Engine حاضر باشد `exportFrame` را با Timeout صدا می‌زند.
2. خروجی Engine شامل Body، CSS، Vars، Fonts، Links، Components، Structure و Files است.
3. اگر Engine نبود/خطا/timeout داد:
   - Fallback داخلی اجرا می‌شود.
   - محدودیت Fallback: 1500 Node و 700000 کاراکتر.
   - دلیل در Notes ثبت می‌شود.
4. Imageهای بزرگ غیر-Inline به Asset تبدیل می‌شوند.

### 8.3 CSS Mode

`referenceCssMode`:

- `standalone`: مقدار Tokenهای استفاده‌شده Inline می‌شود.
- `shared`: HTML به `../tokens.css` لینک می‌شود.
- Shared فقط وقتی Active است که:
  - `tokens.css` در پکیج تولید شود.
  - تمام `vars` استفاده‌شده در CSS مشترک تعریف شده باشند.
- در غیر این صورت:
  - Resolved Mode به Standalone برمی‌گردد.
  - دلیل Fallback در `reference/index.json.cssMode` می‌ماند.

### 8.4 File Naming

`refFileName`:

- نام Frame را Filesystem-safe می‌کند.
- Collision را با ` (2)`، ` (3)` حل می‌کند.
- دقیقاً یک HTML برای هر Reference تولید می‌شود.

---

## 9. Pattern Logic

`patternData(M)`:

1. ساختار هر Reference را از `structure` موتور یا HTML Fallback می‌گیرد.
2. Node را به این شکل نرمال می‌کند:
   - `tag`
   - `component` family name
   - `link` presence
   - `control` type
   - Children با ترتیب
3. Text، Class، Style، ID و Variant Value را حذف می‌کند.
4. Canonical JSON ساختار، کلید گروه است.
5. Fingerprint:

```text
structure-v1:<hash1>-<hash2>-<length>
```

- Hashها FNV-1a هستند.
- گروه‌بندی بر اساس ساختار کامل انجام می‌شود، نه فقط Hash؛ پس Collision باعث ادغام اشتباه نمی‌شود.

### Evidence هر Occurrence

- Reference ID/Name/Page/File
- Width/Height
- Evidence Level: `figma-ir` یا `reference-html`
- Nodeهای واقعی با Path
- Component/Variant/Instance
- Exceptions: Viewport و Variant
- Limitations

Patternها `Observed` هستند، نه Rule تأییدشده.

---

## 10. Reference Index Logic

`referenceIndexData(M, patterns, cssMode)`:

- هر Reference ⇢ یک Entry
- Metadata:
  - title، page، file، width/height
  - tags خالی با Tag Status صریح
  - Modeهای پشتیبانی‌شده
  - Patternها
  - Component/Family/Variant/Instance
  - Token Variables
  - Prototype Links با `resolved` یا `unresolved-in-package`
  - Structure Summary
  - Extraction Status و Evidence Level
- `role: source-evidence-index`
- Classification:
  - `sourceEvidence`
  - `generatedGuides` (فعلاً خالی)

Canonical file: `reference/index.json`.

`components/index.json.references` فقط Pointer است:

```js
{
  schemaVersion,
  status,
  index: 'reference/index.json',
  stats
}
```

---

## 11. Component Graph

`componentGraphData(M, rows, failed)`:

هر Family شامل:

- Stable IDs
- Kind و Page
- Properties و States
- Variantهای موفق/ناموفق
- Tokenهای Bound
- Dependencies
- Observed Instances
- UsedIn
- Extraction Status/Limitations

هر Edge:

```js
{ from, to, type: 'nested-component', status }
```

Statusها:

- `resolved`: در مدل هست
- `missing`: نیست و Remote نیست
- `external`: Remote/Library است

Graph و Index باید از یک مجموعه Row ساخته شوند؛ Lint اختلاف آمار را Error می‌کند.

---

## 12. Enrichment

`enrichModel`:

1. یکتا کردن Component نام‌ها.
2. ساخت نام CSS.
3. محاسبهٔ Color Candidateهای یکتا.
4. Derive Tokenها:
   - Spacing
   - Radius
   - Border Width
5. محاسبهٔ Coverage:
   - Bound
   - Derived
   - Exact
   - Nearest
   - Text
6. ساخت CSS پیشنهادی برای Spec.
7. محاسبهٔ Icon Summary، Screen Grouping، Pattern و Reference Index.

`derived` یک Token واقعی است اما از Variable Figma نیامده؛ باید از Literal متمایز باشد.

---

## 13. Validation

`validate(M, extra)` دو دستهٔ خروجی دارد:

- `issues`: Findingهای منبع
- `dims`: ابعاد امتیاز با وزن و Basis

نمونه‌ها:

- Token Integrity
- Naming Consistency
- Variable Coverage
- Text Style Coverage
- Documentation
- State Coverage

امتیاز کلی Weighted Average است. Errorها امتیاز را صفر نمی‌کنند، اما Self-check نمی‌تواند با Error/Warning باقی‌مانده 100 شود.

### Severity

- `error`: داده/پکیج معتبر نیست
- `warning`: خروجی ممکن است اما نقص دارد
- `info`: شکاف یا پیشنهاد

---

## 14. Lint و Verify

`lintPackage(files, M)`:

- Schemaهای پایه
- Link/Anchor
- CSS Variable Undefined
- CSS Block
- Manifest/Model
- Token Map
- Component Graph
- Pattern
- Reference Index
- Theme Selector
- Font/Assetهای اعلام‌شده
- Self-check وزن‌دار

`scripts/verify.mjs` همان ایده را بدون Figma برای Package بازبینی می‌کند و UI Mode جدا دارد.

قاعده‌ها در [`verify-rules.md`](verify-rules.md).

---

## 15. Generator

`gen(M, mode, rejected, rejInf)`:

1. Enrich.
2. اعمال Rejectهای دستهٔ حدسی.
3. ساخت Token CSS/Map.
4. ساخت Markdown.
5. ساخت Reference و Reference Index.
6. ساخت Component HTML و Graph.
7. ساخت `ai-control.md`.
8. Lint و `validation.md`.
9. ساخت Manifest، Metadata و Report.
10. تولید Fingerprint خروجی‌ها.
11. فیلتر بر اساس Tier.

### Tierها

```text
minimal  = tier <= 0
standard = tier <= 1
full     = tier <= 2
agent    = tier <= 3
```

### ترتیب Authority

- مقدار: `tokens.css`
- ساختار Component: `components/index.json` و HTML
- Reference: Evidence
- Metadata: Manifest/Token Map
- Workflow: `SKILL.md`

---

## 16. Manifest Fingerprint

بعد از فیلتر Mode:

- همهٔ فایل‌های خروجی به‌جز دو مورد Hash می‌شوند.
- `manifest.json` Self-reference است.
- `metadata.json` Timestamp دارد.

الگوریتم:

```text
fnv1a32-dual+length
```

بازبینی تغییر محتوا در Verify با همین الگوریتم انجام می‌شود.

---

## 17. Prompt Logic

`promptData(M)` دادهٔ محدود و مرتب برای Prompt می‌سازد:

- Name/Description
- Users/Goals/Platforms
- Language/Direction
- Themes
- Tokenها
- Text Styleها
- Componentها
- Icon pack
- Separator

`buildPrompt`:

- ساختار ثابت ROLE → OBJECTIVE → CONTEXT → DESIGN SYSTEM → REQUIREMENTS → OUTPUT → PROCESS → SELF-CHECK
- Semantic Tokenها را ترجیح می‌دهد.
- دادهٔ ناموجود را `Not provided` می‌نویسد.
- RTL را در صورت وجود اعمال می‌کند.
- Accessibility قابل خاموش‌کردن است.
- هیچ مقدار ساختگی نمی‌سازد.

---

## 18. Invariantهای مهم

1. `code.js` هرگز مستقیم ویرایش نمی‌شود.
2. Binding صریح بر Value Match اولویت دارد.
3. نام CSS نباید به ترتیب ورودی حساس باشد.
4. Token حل‌نشده نباید CSS ساختگی بگیرد.
5. Reference داخل Reference جدا نمی‌شود.
6. Section خودش Reference نمی‌شود.
7. هر Reference یک HTML با نام خود Frame است.
8. `components/index.json.references` Entry نگه نمی‌دارد.
9. Pattern Fingerprint نباید به Text/Class/Style/ID وابسته باشد.
10. Graph، Pattern و Reference Index از یک مدل مشترک محاسبه می‌شوند.
11. Timeout یا Failure باید صریح گزارش شود.
12. Verify Package و Verify UI دو contract جدا هستند.
13. Manifest نباید ID، License، URL یا Hash جعلی بسازد.
14. `content.md` در Default Scope نیست.
15. D1–D6 تأییدشده‌اند؛ D7 بدون تأیید عمومی نمی‌شود.
