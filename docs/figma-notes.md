# ملاحظات من ملف فيجما (أثناء تحويله إلى React)

تاريخ: 24 أكتوبر 2026 — ملف: Foundations - MEAYAR (Copy)

## تم إصلاحه في فيجما

- 4 متغيرات في Component Colors كان Code Syntax فيها يشير إلى اسم متغير CSS خاطئ (اثنان منها كانا مكررين مع متغيرات أخرى):
  `Service Card/Background/disabled`، `Dropdown Menu/Background/primary`، `Dropdown Menu/Text/primary`، `Drawer/Background/primary`.
- تصحيح الاسم `Drawer/Background/primery` ← `primary`، و`Service Card/Background/Disabled` ← `disabled`.

## تم التعامل معه في الكود (يُفضّل إصلاحه في فيجما)

1. **Component Colors القديمة لا تدعم الوضع الداكن** (البند 5 في تقرير 14 أكتوبر).
   ألوان Button وInput وTags وAvatars وAlerts وغيرها مربوطة بـ Primitives مباشرة. في الكود، الوضع الفاتح مطابق تماماً لفيجما، وفي الوضع الداكن يُعاد ربط كل توكن بالدور المقابل في Semantic (نص، خلفية، حد، أيقونة) — المنطق في `packages/tokens/scripts/build.mjs` (`darkRoleFor`).
   الحل الدائم: إعادة ربط هذه الألوان بطبقة Semantic داخل فيجما، وعندها يُحذف هذا الجزء من السكربت.
2. **Alert** خلفيته `#000000` غير مربوطة بتوكن ← استُخدم `Neutral/900`.
3. **Tag (Gray)** لون النص `#374151` غير مربوط ← استُخدم `Text/secondary`.
4. **Form Control** ألوان العنوان والوصف (`#111827`، `#6b7280`) غير مربوطة ← `Text/primary` و`Text/tertiary`.
5. **Tooltip** الخلفية `#ffffff` غير مربوطة ← `Background/surface`.
6. **Text xl/Regular** مرتبط بـ line-height الخاص بـ `heading-2xs` (40px) بينما Medium وBold مرتبطان بـ `text-xl` (30px). الكود يستخدم 30px للأوزان الثلاثة.
7. **Button / Icon Only** مقاس LG عرضه 44 وارتفاعه 48 ← في الكود مربع 48×48.
8. **ألوان أيقونات Button** غير متسقة بين الحالات (مثلاً أيقونة سوداء في Secondary/Focused). في الكود الأيقونة تأخذ لون النص دائماً.

## ينقص في فيجما

- مكونات **Link** و**Badge** و**Language Switcher** و**Navbar** و**Popover** مذكورة في تقرير 14 أكتوبر لكنها غير موجودة في الملف (توجد توكنز ألوانها فقط). بُني `Link` في الكود من توكنزه، والباقي ينتظر المكوّن في فيجما.
- وضع الخط **IBM Arabic** في Primitives: كل درجات `Charcoal-SY` قيمتها `#ffffff` في هذا الوضع (تبدو غير مكتملة). الكود يستخدم قيم وضع Qomra للألوان، ويغيّر الخط فقط.

## من الدفعة الثانية (25 أكتوبر)

ألوان غير مربوطة بتوكن في فيجما، استُخدم أقرب توكن Semantic في الكود:
- **Accordion:** خلفية `#ffffff`، والعنوان `Gray/900`، والوصف `Gray/500`، والفاصل `Gray/200`، والأيقونات `#222222` ← `Background/page` و`Text/primary` و`Text/tertiary` و`Border/default`.
- **Modal:** العنوان `#111827` والوصف `#6b7280`، وخلفية الأيقونة `Primary-SY/0` مباشرة ← `Text/primary` و`Text/tertiary` و`Background/brand-subtle`.
- **Card:** الحد `#edebe0` (خارج اللوحة) والخلفية `Background/page` ← `Border/subtle` و`Background/surface`. أيقونة البطاقة `Tertiary-SY/900` ← `Service Card/Icon/default`.
- **Breadcrumb:** ألوان النص غير مربوطة ← `Text/tertiary` للروابط و`Text/brand` للصفحة الحالية.


## الدفعة 4 — قرارات تحتاج مراجعة في فيجما

| المكوّن | ما في فيجما | ما في الكود | السبب |
|---|---|---|---|
| Footer | عناوين الأعمدة Secondary-SY/600 على Secondary-SY/25 (3.6:1) | Secondary-SY/700 | تباين 4.5:1 للنص العادي |
| Footer | خلفية زخرفية (نقش) | بدونها | أصل صوري؛ يمكن إضافته كـ background-image من التطبيق |
| Header | لا يوجد نمط تابلت | يتحول للقائمة الجانبية تحت 1200px من عرضه | الروابط السبعة لا تتسع بين 1024 و1200 |
| Header | لا يوجد رابط تخطٍّ | «انتقل إلى المحتوى الرئيسي» يظهر عند Tab | WCAG 2.4.1 |
| Badge | أحمر Background/error (داكن: Red/400، 4.0:1) | Red/500 في الوضعين | تباين الرقم الأبيض |
| Footer | الشعار وأيقونات المتاجر صور | خانات `logo` و`apps` | الأصول الرسمية تأتي من الجهة |
| Navbar / Badge / Popover / Language Switcher | توكنز ألوان فقط بلا مكوّن مرسوم | مبنية على التوكنز ونمط Dropdown/Tooltip | يُفضَّل رسمها في فيجما لتوثيق الحالات |
