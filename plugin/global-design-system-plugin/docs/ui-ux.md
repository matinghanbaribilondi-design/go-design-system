# UI / UX Reference

این سند رفتار کامل رابط پلاگین را توضیح می‌دهد: ساختار صفحه‌ها، Stateها، تعامل‌ها، Preview، Progress، Accessibility، محدودیت‌ها و دلایل UX.

فایل پیاده‌سازی: `ui.html`  
ارتباط با Core: `postMessage` در Figma Plugin Sandbox

---

## 1. مدل کلی رابط

```text
Step 0: Source
Step 1: References
Step 2: Review & build
Step 3: Download
```

- نوار چهار مرحله‌ای همیشه Step جاری را نشان می‌دهد.
- Stepهای گذرانده‌شده قابل کلیک‌اند.
- در شروع، Back غیرفعال است. هنگام ساخت، Stop export کار را در اولین فرصت بین دو بخش متوقف می‌کند.
- Continue در Step 0 تا انتخاب حداقل یک Page غیرفعال است.
- Step 3 نوار پایین را مخفی می‌کند.

---

## 2. پنجرهٔ پلاگین

- اندازهٔ اولیه: `920×720`
- حداقل: `520×420`
- حداکثر: `1400×1400`
- Resize با Grip گوشهٔ پایین راست
- Double-click روی Grip ⇢ بازگشت به `920×720`
- اندازهٔ نهایی در `figma.clientStorage` ذخیره می‌شود
- Resize هنگام Drag پیوسته ارسال می‌شود و در پایان Commit می‌شود

---

## 3. Header

- برند Global Design System
- نام فایل Figma
- Dot وضعیت اتصال/موتور
- اگر Engine موجود نباشد، Dot نارنجی و متن `engine missing` می‌شود

---

## 4. Step 0 — Source

### 4.1 هدف

انتخاب دامنهٔ استخراج:

- Pageها
- Variables & Tokens
- Styleها
- Iconها

به‌صورت پیش‌فرض کامپوننت‌های صفحه‌های انتخابی و وابستگی‌های محلی مرتبط بررسی می‌شوند. گزینهٔ Include components from all pages برای استخراج کتابخانهٔ کامل است.

### 4.2 لیست

- هر Page:
  - نام
  - تعداد Frame/Section
  - تعداد Component
  - Recommendation
- گروه Assets:
  - Variables & tokens
  - Styles
  - Icons

### 4.3 کنترل‌ها

- Search روی نام Page و Asset
- Recommended ⇢ انتخاب Page/Asset پیشنهادی
- Select all ⇢ انتخاب همه

### 4.4 حفظ Selection

- Pageهای ذخیره‌شده فقط اگر هنوز وجود داشته باشند انتخاب می‌مانند.
- اگر Selection ذخیره‌شده نباشد، Pageهای Recommended انتخاب می‌شوند.

---

## 5. Creativity Slider

### 5.1 شش سطح

| Position | Label | Creative Freedom | Internal |
|---|---|---:|---:|
| 0 | Strict | 0% | 0 |
| 1 | Conservative | 20% | 2 |
| 2 | Balanced | 40% | 5 |
| 3 | Creative | 60% | 7 |
| 4 | Advanced Creative | 80% | 9 |
| 5 | Open | 100% | 10 |

- Default: Strict
- مقدار در `clientStorage` ذخیره می‌شود.
- انتخاب قبلی با Internal Level پیدا می‌شود.

### 5.2 Visual Behavior

- Track از سمت چپ تا Marker سیاه می‌شود.
- Marker فعال سیاه است و Focus Ring دارد.
- Dotهای عبورکرده نیز سیاه می‌شوند.
- Label فعال Bold و روشن است.
- Summary Pill دو مورد را نشان می‌دهد:
  - Hard design-system constraints enforced
  - درصد Creative Freedom

### 5.3 Interaction

- Drag
- Click روی Track
- Arrow Left/Right/Up/Down
- Home
- End

### 5.4 Semantics

- `role="slider"`
- `aria-valuemin=0`
- `aria-valuemax=5`
- `aria-valuenow`
- `aria-valuetext` شامل نام سطح، درصد آزادی و اعمال Hard Constraint
- `aria-live="polite"` برای Summary

### 5.5 UX Rule

درصد آزادی خلاقیت یک انتخاب طراحی است، نه احتمال obey کردن قواعد. محدودیت‌های سخت در همهٔ سطوح ثابت‌اند.

---

## 6. Step 1 — References

### 6.1 کشف Frameها

- Frameهای سطح Page
- Frameهای سطح اول داخل Sectionها در هر عمق
- Section خودش Reference نمی‌شود
- Frame داخل Frame جدا ارائه نمی‌شود

### 6.2 کارت Reference

هر نوبت تا ۱۸ کارت نمایش داده می‌شود. در جست‌وجو، Select all فقط نتایج منطبق را اضافه می‌کند.

هر کارت:

- Preview تصویری
- نام Frame
- Page
- اندازه
- Checkbox انتخاب
- دکمهٔ Full View

### 6.3 Preview

- Previewها Lazy Load می‌شوند.
- فقط کارت‌های نزدیک Viewport درخواست تصویر می‌دهند.
- تصویر در Cache UI نگه داشته می‌شود.
- تصویر فقط برای UI است و هرگز وارد ZIP نمی‌شود.

### 6.4 Full View

- بازشدن Overlay تمام‌صفحه
- Fit
- 100%
- Scroll افقی و عمودی
- نمایش ابعاد و درصد Capture
- Close با دکمه، Backdrop و Esc
- Focus پس از بستن برمی‌گردد

### 6.5 Selection Controls

- Search
- Select all
- Recommended
- None
- Reload

### 6.6 Reload

Reload همان Step را ترک نمی‌کند:

- Frameهای جدید اضافه می‌شوند.
- Renameها منعکس می‌شوند.
- Frameهای حذف‌شده انتخاب نمی‌مانند.
- Selection Frameهای موجود حفظ می‌شود.
- Previewها تازه می‌شوند.
- پیام نتیجه: Added / Renamed / Removed / Nothing changed

### 6.7 Reference CSS Mode

دو گزینه:

- `Standalone` — مستقل
- `Shared tokens.css`

Shared فقط پس از بررسی Core فعال می‌شود؛ در غیر این صورت Fallback صریح رخ می‌دهد.

---

## 7. Step 2 — Review & build

در نسخهٔ ۲.۲ گزینهٔ Reference frames only محدودهٔ کشف کامپوننت‌ها را به رفرنس‌ها و وابستگی‌های آن‌ها محدود می‌کند. انتخاب سبک‌ها و مجموعه‌های توکن مستقل است. با انتخاب این محدوده باید دست‌کم یک رفرنس برگزیده شود. حالت Require complete renders پیش‌فرض است و در صورت فریم حذف‌شده، HTML خالی یا ناقص یا رندر جایگزین تحویل را متوقف می‌کند. خروجی ضعیف‌تر در حالت غیرفعال با گزارش همراه می‌شود. گزینهٔ 1× وضوح تصاویر را کنترل می‌کند و Match unique colors تطبیق بر اساس مقدار را برای رنگ‌های یکتا فعال می‌کند.

مرور تنظیمات پیش از ساخت شامل صفحه‌ها، محدودهٔ کامپوننت‌ها، سطح خلاقیت و روش CSS است. ساخت با Build package شروع می‌شود. زمان سپری‌شده و ۲۴ پیام اخیر قابل مشاهده‌اند.

### 7.1 Layout

- Progress Ring
- درصد
- عنوان مرحله
- متن Sub-stage
- Task List پنج‌مرحله‌ای

### 7.2 Taskها

1. Mapping variables and token aliases
2. Reading local styles
3. Scanning pages, components and dependencies
4. Detecting icons and rendering HTML
5. Packaging files for AI agents

### 7.3 Progress دقیق

Core علاوه بر درصد، Label می‌فرستد:

- مرحلهٔ جاری
- `Reference 3/12: Settings`

UI آن Label را نمایش می‌دهد تا یک درصد ثابت شبیه Freeze به نظر نرسد.

### 7.4 Rendering Policy

- هر Reference حداکثر ۳۰ ثانیه
- هر Component حداکثر ۳۰ ثانیه
- بین Referenceها Event Loop آزاد می‌شود
- Timeout باعث توقف کل Build نمی‌شود

### 7.5 Error State

- عنوان `Build stopped`
- متن خطا
- درصد `ERROR`
- دستور بازگشت و Retry
- هیچ فایلی به‌عنوان موفق تحویل داده نمی‌شود

---

## 8. Step 3 — Download

### 8.1 فایل‌ها

- گروه‌بندی Root / Reference / Components / Metadata و...
- تعداد فایل هر گروه
- Type Badge
- مسیر
- اندازه

### 8.2 Summary

- تعداد فایل
- حجم
- تعداد Token
- Component
- Component HTML
- Reference

### 8.3 ZIP

در نسخهٔ ۲.۲ متن‌های حداقل ۱۰۲۴ بایتی در صورت پشتیبانی مرورگر و کاهش حجم با Deflate ذخیره می‌شوند. بقیهٔ فایل‌ها با Store وارد ZIP می‌شوند.


- ZIP در Browser UI ساخته می‌شود.
- پیاده‌سازی داخلی ZIP با CRC32 است.
- فایل Binary از Base64 به Byte تبدیل می‌شود.
- نام فایل نهایی: `<file-name>-design-system.zip`
- هیچ Compression خارجی یا Network وابستگی ندارد.

### 8.4 Rebuild

- پاک‌کردن فایل‌ها
- بازگشت به Step 0
- استفاده از Source Selection جدید

---

## 9. Settings و Persistence

`clientStorage`:

- `ui-size`
- `sel2`: Selection و تنظیمات
- `settings`
- آخرین سطح Creativity از طریق Selection

هیچ دادهٔ طراحی به‌طور کامل در Local Storage مرورگر ذخیره نمی‌شود؛ Storage از Figma API است.

---

## 10. Visual Language

- رابط مونوکروم و کم‌نویز
- Surface سفید/خاکستری روشن
- متن اصلی تیره، Secondary خاکستری
- Borderهای نازک
- Radiusهای ۷–۱۰ پیکسل
- Progress و Success با سیاه/خاکستری؛ Error با قرمز
- کارت‌های Reference Grid دو یا سه ستونه بر اساس عرض
- در موبایل/عرض کم: یک ستون

UI از Tailwind استفاده نمی‌کند؛ CSS محلی و محدود دارد.

---

## 11. Responsive Behavior

- Toolbarها در عرض کم Wrap می‌شوند یا Search کوچک‌تر می‌شود.
- Reference Grid:
  - کمتر از 1000px: دو ستون
  - بیشتر از 1000px: سه ستون
  - کمتر از 600px: یک ستون
- Progress Area حداقل ارتفاع قابل‌اسکرول دارد.
- Footer در Step 3 مخفی است.

---

## 12. Accessibility

- دکمه‌ها `type="button"` دارند.
- Preview Card با Enter/Space باز می‌شود.
- Full View `role="dialog"` و `aria-modal="true"` دارد.
- Esc Viewer را می‌بندد.
- Slider کامل با Keyboard کار می‌کند.
- Summary دارای `aria-live`.
- هدف لمسی Grip و Marker بزرگ‌تر از آیکن بصری است.
- Statusهای Loading و Error متن دارند، نه فقط رنگ.

### محدودیت

Screenreader روی Canvas خود Figma خارج از کنترل Plugin است. UI داخلی Plugin Accessibility دارد، اما Canvas Figma مرجع جداگانه دارد.

---

## 13. UX تصمیم‌های مهم

| تصمیم | دلیل |
|---|---|
| Reference فقط Evidence | جلوگیری از اینکه Agent Layout را با Token Value اشتباه بگیرد |
| Full View دو محوره | Frameهای بلند/عریض باید کامل بررسی شوند |
| Reload در همان Step | عدم از دست دادن Selection هنگام تغییر فایل |
| Shared پیش‌فرض رابط | Reference قاطع و مستقل |
| Shared Optional | کاهش تکرار با پذیرش وابستگی به Package |
| Progress Label | جلوگیری از برداشت Freeze در Renderهای سنگین |
| Timeout | تضمین اینکه یک Frame معیوب کل Build را متوقف نکند |
| ZIP سمت UI | Sandbox و Figma UI مسئولیت جدا دارند |
| بدون Network | حریم خصوصی و اجرای آفلاین |

---

## 14. محدودیت‌های شناخته‌شده

- Preview در Plugin است، نه در پکیج.
- Full View یک تصویر است، نه HTML تعاملی.
- Static UI Test جای تست کامل Browser را نمی‌گیرد.
- Errorهای Figma Canvas توسط Plugin قابل‌کنترل نیستند.
- Referenceهای Shared برای نمایش به `tokens.css` نیاز دارند.
- فونت‌های سفارشی نیازمند فایل مجاز کاربر هستند.
- Real Figma Frameهای بسیار بزرگ ممکن است به Fallback یا Failure برسند؛ این حالت صریح گزارش می‌شود.
