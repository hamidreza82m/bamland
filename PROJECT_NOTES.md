# باملند — یادداشت پروژه (برای ایجنت / توسعه‌دهنده)

آخرین به‌روزرسانی: 2026-12-08

## هویت پروژه
- سایت: منوی دیجیتال کافه و رستوران **بام‌لند** اراک
- دامنه: https://arakbamland.ir
- موقعیت: نظم‌آباد اراک، خیابان پدافند، مجموعه باملند (جستجوهای محلی: باملند سی‌گل / سی گل)
- اینستاگرام: @arakbamlandcafe
- تلفن: 09128586583
- طراح: حمیدرضا محمدی — https://hamidreza82m.github.io/me/
- پالت اصلی (دارک): بورگاندی `#6b0404` · طلایی `#e8d9a8` · جنگلی `#0c2f1c` · پس‌زمینه `#050a08`
- لایت‌مود: کرم گرم `#faf6ef` · طلای شامپاینی `#b8952f` · شراب عمیق `#7a1218`

## استک
- فرانت: HTML / CSS / JS خالص (بدون فریم‌ورک)، RTL، موبایل‌فرست
- داده منو: `data/menu.json` (schema نسخه ۲: `categories` + `items` + `gallery`)
- ادمین: PHP در `admin/` (لاگین ساده، رمز پیش‌فرض **2099** در `admin/index.php`)
- آپلود عکس: `uploads/` (نیاز به دسترسی نوشتن روی هاست)
- PWA: `manifest.webmanifest` + `sw.js`
- مسیرها **نسبی** باشند (سایت گاهی در زیرپوشه دیپلوی می‌شود)

## ساختار صفحات
| فایل | نقش |
|------|-----|
| `index.html` | خانه، هیرو، گالری، تخفیف، درباره، نقشه، بلوک سئو محلی |
| `cafe.html` | منوی غذا |
| `bar.html` | منوی کافه (نوشیدنی + دسر) |
| `assets/js/app.js` | تم، مودال آیتم، رندر منو، گالری، PWA |
| `assets/css/style.css` | UI کامل + لایت/دارک + ریسپانسیو موبایل |

## دسته‌بندی منو (فعلی)
**غذا (`cafe.html`):** pizza, burgers, pasta, salads, appetizers  
**کافه (`bar.html`):** hot_drinks, tea, milkshake, herbal, desserts  

دسر مال منوی کافه است (نه غذا).

## کارهای انجام‌شده (خلاصه تاریخچه)
1. مهاجرت به معماری menu v2 + ادمین PHP
2. رفع باگ JS، کش منو در localStorage، گالری RTL
3. تم دارک/لایت + مودال «مشاهده» آیتم + انیمیشن نرم کارت
4. آیکون‌های SVG اختصاصی‌تر
5. ریسپانسیو موبایل قوی (sticky tabs، bottom-sheet مودال، گوشی کوچک)
6. لایت‌مود با پالت گرم لوکس (نه خاکستری بی‌روح)
7. سئو: کلمات کلیدی محلی (باملند اراک منو، باملند سی گل، قیمت غذا…)، FAQ schema، بلوک متنی محلی، sitemap

## کارهای بعدی پیشنهادی
- [ ] جایگزین کردن منوی **دمو** با منوی واقعی باملند (قیمت و نام آیتم‌ها از صاحب کسب‌وکار)
- [ ] عکس واقعی غذا/نوشیدنی در `uploads/` و فیلد `photo` آیتم‌ها
- [ ] عکس هیرو واقعی مجموعه به‌جای `hero-bg.webp`
- [ ] بررسی رمز ادمین و سخت‌تر کردن احراز هویت در صورت نیاز
- [ ] ثبت سایت در Google Search Console و ارسال sitemap
- [ ] افزودن `og` و تصاویر اختصاصی برای cafe/bar در صورت تمایل
- [ ] اگر هاست زیرپوشه است (مثلاً `/bamland2/`) مسیر SW و canonical را تست کن
- [ ] نسخه PHP ادمین را بعد از هر ریست artifacts دوباره چک کن

## نکات فنی مهم
- بعد از تغییر CSS/JS نسخه `?v=` در HTML و نام کش در `sw.js` را بالا ببر
- برای دیپلوی: محتویات zip را روی هاست بگذار؛ `uploads/` قابل نوشتن باشد
- Hard Refresh بعد از آپلود ضروری است (SW قدیمی)
- فایل نهایی بسته‌بندی: `bamland-digital-menu.zip`

## سئو — کلمات هدف
باملند اراک منو · منوی باملند اراک · باملند سی گل · بام لند سی گل · قیمت غذا در رستوران بام لند اراک · رستوران باملند اراک · کافه باملند اراک · کافه بام لند نظم آباد · منوی کافه باملند

## فایل‌هایی که معمولاً دست می‌خورند
- ظاهر/تم: `assets/css/style.css`
- رفتار UI: `assets/js/app.js`
- منو: `data/menu.json` یا از پنل `admin/`
- سئو متا: `index.html`, `cafe.html`, `bar.html`

## Fix log — 2026-12-08 evening
- Light mode: full cohesive palette (cream bg, wine text/accents, readable buttons white-on-burgundy)
- Desktop: mobile size overrides scoped under `@media (max-width: 639px)` so desktop layout restored
- Modal X: `closest('[data-close]')` + direct `onclick` on close button (SVG was swallowing clicks)

## Fix log — 2026-12-09
- Brand spelling: بامـ‌لند (tatweel) sitewide
- Phone: only 09128586583
- Light logo: CSS filter green (white logo visible)
- Font: self-hosted Vazirmatn (assets/fonts/*.woff2)
- Install toast after 30s (minimal glass)
- Admin upload: auto resize/compress WebP (max 1400px, q78)
- Gallery images: loading=lazy decoding=async
- SEO/GEO strengthened for بامـ‌لند اراک / بهترین کافه رستوران اراک

## کلمات پنهان جستجو (keywords)
در هر آیتم فیلد `keywords` (رشته، با ویرگول) — فقط برای سرچ؛ در UI مشتری دیده نمی‌شود.
مثال: `"name": "کانفیت", "keywords": "نان سیر، سیر، garlic"`
