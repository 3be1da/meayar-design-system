# MEAYAR Design System — React

مكتبة مكونات React مبنية من ملف فيجما **Foundations - MEAYAR**. عربية أولاً (RTL)، تدعم الوضع الداكن، ومتوافقة مع معايير الوصول (WCAG) عبر React Aria.

```
packages/
  tokens/   @meayar/tokens  ← التوكنز من فيجما: CSS variables + JS + DTCG JSON
  react/    @meayar/react   ← المكونات
apps/
  docs/     موقع التوثيق للمطورين (على طريقة shadcn/ui)
.storybook/                 ← بيئة تطوير واختبار المكونات
docs/                       ← صفحات Storybook وملاحظات فيجما
docker/nginx.conf           ← إعداد الخادم داخل حاوية Docker
Dockerfile                  ← بناء صورة التوثيق
docker-compose.yml          ← التشغيل بأمر واحد
example.env                 ← إعدادات Docker (انسخه إلى .env)
deploy.sh, redeploy.sh      ← النشر على سيرفر مع nginx (بدون Docker)
```

## التشغيل

```bash
pnpm install
pnpm docs             # موقع التوثيق على http://localhost:5173
pnpm docs:build       # يبني الموقع إلى apps/docs/dist (ارفعه على Vercel أو Netlify أو GitHub Pages)
pnpm storybook        # Storybook على http://localhost:6006
pnpm test             # الاختبارات (سلوك + RTL + axe)
pnpm build            # يبني التوكنز ثم المكتبة إلى dist/
```

يتطلب Node 20+ و pnpm 10.

## موقع التوثيق

`apps/docs` يستورد المكونات من الكود المصدري مباشرة، فأي تعديل على مكوّن يظهر فوراً في الموقع.

- **إضافة مثال:** ملف جديد في `apps/docs/src/examples/` يصدّر مكوّناً افتراضياً. المعاينة وتبويب «الكود» يُولّدان من الملف نفسه.
- **صفحة مكوّن جديد:** أضفه إلى `src/site/nav.ts` و`src/pages/components.tsx` و`src/pages/index.ts`.
- **جداول الخصائص** تُولَّد تلقائياً من تعليقات TypeScript في المكونات (`scripts/gen-props.mjs`).
- الروابط بالشكل `#button` و`#colors`، فيعمل الموقع كملفات ثابتة على أي استضافة دون إعداد خادم.


## النشر على سيرفر (VPS) بدون Docker

السكربتان `deploy.sh` و`redeploy.sh` يبنيان موقع التوثيق على السيرفر نفسه ويقدّمانه عبر nginx. شهادة HTTPS من Cloudflare، فـ nginx يستمع على المنفذ 80. يعملان على Debian وUbuntu، ويحتاجان صلاحية root.

**أول مرة:**
```bash
git clone git@github.com:3be1da/meayar-design-system.git
cd meayar-design-system
sudo ./deploy.sh docs.example.com
```
يثبّت nginx وNode.js وpnpm إذا لم تكن موجودة، ويبني المكتبة، ويشغّل الاختبارات، ويبني الموقع. بعدها ينشر البناء في `/var/www/meayar/current`، ويكتب إعداد nginx في `/etc/nginx/sites-available/meayar`، ويتأكد أن الموقع يرد.

**عند وجود تعديلات جديدة:**
```bash
sudo ./redeploy.sh             # يسحب آخر commits من main، ويبني، وينشر
sudo ./redeploy.sh --force     # يعيد البناء حتى لو لا توجد commits جديدة
sudo ./redeploy.sh --rollback  # يرجع النسخة السابقة فوراً، بدون بناء
sudo ./redeploy.sh --list      # النسخ المحفوظة (آخر 5)
```
النسخة الجديدة لا تصير live إلا بعد أن ينجح البناء والاختبارات. إذا فشلت أي خطوة، يبقى الموقع على النسخة الحالية.

**إعداد Cloudflare:** أضف سجل A للدومين يشير إلى IP السيرفر مع تفعيل Proxy (الغيمة البرتقالية)، واختر وضع SSL ‏**Flexible**، وفعّل **Always Use HTTPS**. إذا أردت وضع **Full (strict)**، أنشئ Origin Certificate من Cloudflare ومرّر مساره:
```bash
sudo ORIGIN_CERT=/etc/ssl/cloudflare/origin.pem ORIGIN_KEY=/etc/ssl/cloudflare/origin.key ./deploy.sh docs.example.com
```

إعدادات اختيارية: `RUN_TESTS=0` لتخطي الاختبارات، و`KEEP_RELEASES=5`، و`GIT_BRANCH=main`. يحفظ `deploy.sh` إعداداته في `/etc/meayar/deploy.env`، ويقرؤها `redeploy.sh` من هناك.

## النشر بـ Docker

يبني المشروع داخل الحاوية (التوكنز ← المكتبة ← التوثيق) ثم يقدّم التوثيق كموقع ثابت عبر nginx. لا حاجة لتثبيت Node أو pnpm على الخادم.

**المتطلبات:** Docker مع Compose v2 (`docker compose`)، وملف `pnpm-lock.yaml` موجود في المستودع (البناء يستخدم `--frozen-lockfile`، وبدونه يتوقف البناء). إذا لم يكن موجوداً شغّل `pnpm install` مرة واحدة وأضفه إلى git.

```bash
cp example.env .env      # اختياري: كل الإعدادات لها قيم افتراضية
docker compose up -d     # يبني الصورة في أول تشغيل ثم يشغّلها
```

بعدها افتح `http://localhost:8080` (أو المنفذ الذي وضعته في `APP_PORT`).

| الأمر | الاستخدام |
|---|---|
| `docker compose up -d --build` | بعد أي تعديل في الكود: يعيد البناء والتشغيل |
| `docker compose logs -f docs` | السجلات |
| `docker compose ps` | الحالة، ومنها نتيجة فحص الصحة (`healthy`) |
| `docker compose down` | الإيقاف والحذف |

### الإعدادات (`.env`)

| المتغير | الافتراضي | الوصف |
|---|---|---|
| `APP_PORT` | `8080` | المنفذ على الخادم |
| `APP_BIND` | `0.0.0.0` | `127.0.0.1` ليكون متاحاً من الخادم نفسه فقط (خلف reverse proxy) |
| `DOCS_TARGET` | `auto` | `storybook` أو `site` (موقع التوثيق في `apps/docs`). `auto` يختار `site` إذا كان `apps/docs` حزمة في `pnpm-workspace.yaml`، وإلا Storybook |
| `IMAGE_NAME`, `IMAGE_TAG` | `meayar-docs`, `latest` | اسم الصورة ووسمها |
| `NODE_VERSION` | `22` | نسخة Node للبناء (20 إلى 24). نسخة pnpm تُقرأ من `packageManager` في `package.json` |
| `NGINX_VERSION` | `stable` | صورة nginx. `stable` تأخذ آخر نسخة مُحدَّثة أمنياً؛ ضع رقماً (مثل `1.28`) لبناء ثابت |

لا يوجد أي سر أو مفتاح في الإعدادات؛ الموقع ثابت بالكامل.

### ما في الحاوية

- **مرحلتان:** مرحلة البناء (Node 22 + pnpm) لا تدخل الصورة النهائية. الصورة النهائية `nginx-unprivileged` فيها ملفات الموقع فقط، وتعمل بمستخدم غير root على المنفذ 8080.
- **الحماية:** نظام ملفات للقراءة فقط، بدون أي صلاحيات (`cap_drop: ALL`)، و`no-new-privileges`.
- **فحص الصحة:** `GET /healthz` يرد `ok`، ومعرَّف في `Dockerfile` فيعمل أيضاً مع `docker run`، ويظهر في `docker compose ps` كـ `healthy`.
- **التخزين المؤقت:** ملفات `/assets/` (أسماؤها فيها hash) تُخزَّن سنة، وباقي الصفحات يُعاد التحقق منها في كل نشر. ضغط gzip مفعّل.
- **الملفات المستثناة** من البناء في `.dockerignore`: `node_modules` و`dist` و`.env` و`.git`.

### خلف reverse proxy مع HTTPS

ضع `APP_BIND=127.0.0.1` ووجّه النطاق إلى `http://127.0.0.1:${APP_PORT}`. مثال nginx:

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
}
```

### الخط في الصورة

إذا وضعت ملفات خط Qomra المرخّصة في `packages/tokens/fonts/qomra/` قبل البناء فستدخل الصورة وتُقدَّم مع الموقع؛ تأكد أن رخصة الويب تسمح بذلك. بدونها يُستخدم IBM Plex Sans Arabic.

## الاستخدام في تطبيق

```tsx
import '@meayar/tokens/fonts.css';
import '@meayar/tokens/tokens.css';
import '@meayar/react/styles.css';
import { MeayarProvider, Button, TextField } from '@meayar/react';
import { RiSendPlaneLine } from '@remixicon/react';

export function App() {
  return (
    <MeayarProvider locale="ar-SY" theme="light">
      <TextField label="الاسم الكامل" isRequired />
      <Button iconEnd={RiSendPlaneLine}>إرسال</Button>
    </MeayarProvider>
  );
}
```

`MeayarProvider` يضبط الاتجاه واللغة والثيم والخط لكل ما بداخله، ويجعل النوافذ المنبثقة (Tooltip وغيرها) تُعرض داخله فترث نفس الإعدادات.

| الخاصية | القيم | ملاحظة |
|---|---|---|
| `locale` | `ar-SY` (افتراضي)، `en-US`… | أي لغة عربية تقلب الاتجاه إلى RTL تلقائياً |
| `numberingSystem` | `latn` (افتراضي)، `arab` | الأرقام اللاتينية كما في فيجما؛ `arab` للأرقام الهندية |
| `theme` | `light`، `dark`، `system` | من مجموعة Semantic (Light/Dark). إن لم يُحدَّد يُورَث من الأب |
| `font` | `qomra`، `ibm` | من أوضاع مجموعة Primitives. إن لم يُحدَّد يُورَث من الأب |

### تصغير حجم الحزمة

React Aria يضم ترجمات لحوالي 34 لغة. لإبقاء العربية والإنجليزية فقط (في Vite):

```ts
import optimizeLocales from '@react-aria/optimize-locales-plugin';

plugins: [{ ...optimizeLocales.vite({ locales: ['ar', 'en'] }), enforce: 'pre' }, react()]
```

استخدم رمز اللغة فقط (`ar` وليس `ar-SY`) لأن ملف العربية في React Aria هو `ar-AE`.

## مبادئ مهمة

**الاتجاه.** لا توجد خاصية `rtl` في المكونات. الاتجاه يأتي من `MeayarProvider`، وكل التنسيقات تستخدم الخصائص المنطقية (`padding-inline`, `inset-inline-start`…). الأيقونات الاتجاهية (الأسهم) تُقلب تلقائياً عبر `flipInRtl`.

**الأسماء.** خصائص المكونات تطابق خصائص فيجما: `size`, `color`, `hierarchy`… مع ثلاثة استثناءات:
- `State` (Hover/Focused/Pressed) يأتي من التفاعل، وليس خاصية. فقط `isDisabled` و`isInvalid` و`isPending`.
- `RTL` يأتي من `MeayarProvider`.
- `Icon Left/Right` صارت `iconStart/iconEnd` لأنها تنعكس في العربية.

**التوكنز.** المكونات لا تستخدم ألواناً ثابتة. أسماء متغيرات CSS تطابق Code Syntax في Dev Mode بفيجما، مثل `var(--color-text-primary)` و`var(--button-background-brand-primary-default)`.

**الأيقونات.** صفحة الأيقونات في فيجما هي مكتبة Remix Icon، فالكود يستخدم الحزمة الرسمية `@remixicon/react` بنفس الأسماء (`link-m` ← `RiLinkM`).

## تحديث التوكنز بعد أي تعديل في فيجما

1. في فيجما: Plugins → Development → Import plugin from manifest… واختر `packages/tokens/figma-plugin/manifest.json` (مرة واحدة فقط).
2. شغّل **MEAYAR Token Export** في ملف Foundations ونزّل الملفات الستة.
3. ضعها في `packages/tokens/src/` واستبدل القديمة.
4. `pnpm tokens` ثم راجع الفرق في git.

المخرجات في `packages/tokens/dist/`:
- `tokens.css` — كل المتغيرات، مع `[data-theme="dark"]` و`[data-font="ibm"]` والخطوط المتجاوبة (Tablet ≤ 1023px، Mobile ≤ 767px).
- `text-styles.css` — كلاسات لأنماط النصوص الـ36، مثل `.ds-text-md-medium` و`.ds-heading-xl-bold`.
- `index.js` — `vars` (مراجع CSS) و`values` (القيم الفعلية) للاستخدام في JS.
- `tokens.dtcg.json` — بصيغة W3C Design Tokens لـ Style Dictionary أو Tokens Studio.

## الخط

خط **itf Qomra Arabic** تجاري ولا يمكن تضمينه في الحزمة. بعد شراء رخصة الويب ضع ملفات woff2 في `packages/tokens/fonts/qomra/` بالأسماء الموجودة في `fonts.css`. حتى ذلك الحين تظهر النصوص بخط IBM Plex Sans Arabic (رخصة مفتوحة).

## المكونات

| المكوّن (React) | فيجما | الحالة |
|---|---|---|
| `MeayarProvider`, `Icon` | — | ✅ |
| `Button` | Button | ✅ 5 مقاسات × لونين × 4 مستويات + أيقونات + تحميل |
| `Link` | — (التوكنز فقط) | ✅ |
| `TextField` | Input, Input / Label | ✅ Name, Search, Password, Phone, Money, Copy, Link, Textarea |
| `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Switch` | Form Control | ✅ |
| `Alert` | Alert | ✅ |
| `Spinner` | Spinner | ✅ |
| `Tag` | Tag | ✅ 3 × 7 × 3 |
| `Avatar` | Avatar | ✅ 8 مقاسات + حالة |
| `Tooltip` | Tooltip | ✅ |
| `Divider` | Divider | ✅ |
| `Select`, `SelectItem` | Select (Single) | ✅ الدفعة 2 |
| `Tabs`, `TabList`, `Tab`, `TabPanel` | Tabs | ✅ Line و Pill |
| `Modal`, `ModalTrigger` | Modal | ✅ |
| `Accordion`, `AccordionItem` | Accordion | ✅ |
| `Breadcrumbs` | Breadcrumb | ✅ |
| `Pagination` | Pagination | ✅ |
| `Progress` | Progress / Bar, Circle | ✅ |
| `Skeleton` | Skeleton | ✅ |
| `Toaster`, `toast()` | Toast | ✅ |
| `OTPInput` | OTP Input | ✅ |
| `DropdownMenu`, `MenuItem`, `MenuSeparator` | Dropdown Menu | ✅ |
| `Stepper` | Stepper | ✅ |
| `EmptyState` | Empty State | ✅ |
| `Card` | Card | ✅ |
| `Table`, `TableHeader`, `Column`, `TableBody`, `Row`, `Cell` | Table | ✅ ترتيب وتحديد |
| `DatePicker`, `Calendar` | Date Picker | ✅ الدفعة 3 · ميلادي وهجري |
| `FileUpload`, `FileItem` | File Upload | ✅ سحب وإفلات + حالات الرفع |
| `Slider` | Slider | ✅ قيمة واحدة ونطاق |
| `Rating` | Rating | ✅ عرض وإدخال |
| `Drawer`, `DrawerTrigger` | Drawer | ✅ |
| `ButtonGroup`, `ButtonGroupItem` | Button Group | ✅ اختيار واحد أو متعدد |
| `ServiceCard` | Service Card | ✅ |
| `Document` | Document | ✅ |
| `Stat` | Stats | ✅ |
| `OfficialBanner` | Official Banner | ✅ |

| `Badge` | notification-badge | ✅ الدفعة 4 |
| `Popover`, `PopoverTrigger` | Popover (توكنز) | ✅ |
| `Navbar` | Header (صف الروابط) | ✅ نمط Disclosure navigation |
| `LanguageSwitcher` | Header / Footer | ✅ |
| `Header` | Header | ✅ Variant 1/2 + جوال (container query عند 1200px) + رابط تخطي |
| `Footer` | Footer | ✅ فاتح/داكن + جوال |
| `SideNavigation` | Side Navigation | ✅ |
| `PageFeedback` | Page Feedback | ✅ Question, Negative Form, Thanks |
| `CookieConsent` | Cookie Consent | ✅ Banner, Card |
| `AccessibilityToolbar` | Accessibility Toolbar | ✅ حجم الخط، تباين، رمادي، خط مقروء، إبراز الروابط |

كل مكونات ملف فيجما (47) صارت في المكتبة.

تقرير الفحص الأخير وإصلاحاته: [`docs/audit-2026-10-28.md`](docs/audit-2026-10-28.md).

## ملاحظات من فيجما تحتاج قراراً

راجع `docs/figma-notes.md`.
