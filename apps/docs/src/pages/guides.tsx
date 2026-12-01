import { PageHeader, H2, P, C, UL, CodeBlock, Callout, Steps, Step, InstallCommand, DataTable, Preview } from '../site/Doc';
import { href } from '../site/router';

export const IntroductionPage = () => (
  <>
    <PageHeader
      title="مقدمة"
      en="Introduction"
      description="معيار مكتبة مكونات React مبنية مباشرة من ملف فيجما Foundations - MEAYAR. مكتوبة للعربية أولاً، تدعم الوضع الداكن، ومتوافقة مع معايير الوصول."
    />
    <P>
      كل لون ومسافة وخط في المكونات يأتي من توكنز فيجما، وأسماء متغيرات CSS هي نفسها التي يعرضها Dev Mode. عندما يغيّر المصمم قيمة
      في فيجما، يتحدّث الكود بإعادة تصدير التوكنز فقط.
    </P>

    <H2>ما الذي يميّزها</H2>
    <UL>
      <li>
        <strong>العربية أولاً.</strong> الاتجاه يأتي من <C>MeayarProvider</C>، وكل التنسيقات بالخصائص المنطقية. مكوّن واحد يعمل
        بالاتجاهين بدل نسختين.
      </li>
      <li>
        <strong>إمكانية الوصول مدمجة.</strong> المكونات التفاعلية مبنية على React Aria من Adobe: لوحة المفاتيح، والتركيز، وقارئ الشاشة،
        واللمس.
      </li>
      <li>
        <strong>مطابقة لفيجما.</strong> خصائص المكونات بنفس أسماء خصائص فيجما (<C>size</C>, <C>color</C>, <C>hierarchy</C>)، فينتقل المطوّر
        من Dev Mode إلى الكود دون ترجمة.
      </li>
      <li>
        <strong>بلا مكتبة تنسيق إضافية.</strong> CSS Modules ومتغيرات CSS فقط. حجم المكتبة كاملة نحو 19 كيلوبايت JS و29 كيلوبايت CSS.
      </li>
    </UL>

    <H2>الحزم</H2>
    <DataTable
      head={['الحزمة', 'المحتوى']}
      rows={[
        [<C>@meayar/tokens</C>, 'متغيرات CSS بالوضعين، كلاسات أنماط النصوص، قيم JS، وملف DTCG لـ Style Dictionary.'],
        [<C>@meayar/react</C>, 'المكونات و MeayarProvider.'],
      ]}
    />

    <Callout type="tip" title="ابدأ من هنا">
      <p>
        اتبع <a href={href('installation')}>التثبيت</a>، ثم اقرأ <a href={href('rtl')}>العربية والاتجاه</a> لأنها تغيّر طريقة كتابة التنسيقات.
      </p>
    </Callout>
  </>
);

export const InstallationPage = () => (
  <>
    <PageHeader title="التثبيت" en="Installation" description="ثلاث خطوات لإضافة معيار إلى تطبيق React 18 أو أحدث." />
    <Steps>
      <Step title="ثبّت الحزم">
        <InstallCommand pkgs="@meayar/react @meayar/tokens @remixicon/react" />
      </Step>
      <Step title="استورد ملفات CSS مرة واحدة">
        <P>في ملف الدخول للتطبيق (<C>main.tsx</C> أو <C>app/layout.tsx</C>):</P>
        <CodeBlock
          title="main.tsx"
          code={`import '@meayar/tokens/fonts.css';
import '@meayar/tokens/tokens.css';
import '@meayar/react/styles.css';`}
        />
      </Step>
      <Step title="لفّ التطبيق بـ MeayarProvider">
        <CodeBlock
          title="App.tsx"
          code={`import { MeayarProvider, Button } from '@meayar/react';

export function App() {
  return (
    <MeayarProvider locale="ar-SY" theme="light">
      <Button>إرسال</Button>
    </MeayarProvider>
  );
}`}
        />
      </Step>
    </Steps>

    <H2>الخط</H2>
    <P>
      خط <strong>itf Qomra Arabic</strong> تجاري ولا يأتي مع الحزمة. بعد شراء رخصة الويب ضع ملفات woff2 في{' '}
      <C>packages/tokens/fonts/qomra/</C>. حتى ذلك الحين تظهر النصوص بخط IBM Plex Sans Arabic.
    </P>
    <InstallCommand pkgs="@fontsource/ibm-plex-sans-arabic" />

    <H2>Next.js</H2>
    <P>
      المكونات التفاعلية تعمل على المتصفح. في App Router ضع <C>MeayarProvider</C> في مكوّن عليه <C>'use client'</C> واستخدمه في{' '}
      <C>layout.tsx</C>، وأضف <C>dir="rtl"</C> و<C>lang="ar"</C> على وسم <C>html</C> لتجنّب وميض الاتجاه عند التحميل.
    </P>
    <CodeBlock
      title="app/providers.tsx"
      code={`'use client';
import { MeayarProvider } from '@meayar/react';

export function Providers({ children }: { children: React.ReactNode }) {
  return <MeayarProvider locale="ar-SY">{children}</MeayarProvider>;
}`}
    />
  </>
);

export const UsagePage = () => (
  <>
    <PageHeader
      title="الاستخدام و MeayarProvider"
      en="Usage"
      description="MeayarProvider يضبط الاتجاه واللغة والثيم والخط لكل ما بداخله، ويعرض النوافذ المنبثقة داخله لترث الإعدادات نفسها."
    />
    <Preview name="provider-demo" minHeight={200} />
    <H2>الخصائص</H2>
    <DataTable
      head={['الخاصية', 'القيم', 'الوصف']}
      rows={[
        [<C>locale</C>, <C>ar-SY</C>, 'أي لغة عربية تقلب الاتجاه إلى RTL. تضبط أيضاً تنسيق الأرقام والتواريخ.'],
        [<C>theme</C>, <C>light | dark | system</C>, 'من مجموعة Semantic في فيجما. system يتبع إعداد الجهاز.'],
        [<C>font</C>, <C>qomra | ibm</C>, 'من أوضاع مجموعة Primitives.'],
      ]}
    />
    <H2>مطابقة خصائص فيجما</H2>
    <P>كل Variant property في فيجما تقابلها خاصية بالاسم نفسه، مع ثلاثة استثناءات:</P>
    <DataTable
      head={['في فيجما', 'في React', 'السبب']}
      rows={[
        [<C>State = Hover / Focused / Pressed</C>, '—', 'تأتي من التفاعل الفعلي. فقط المعطّل والخطأ والتحميل خصائص.'],
        [<C>State = Disabled</C>, <C>isDisabled</C>, 'بأسلوب React Aria.'],
        [<C>RTL = True</C>, '—', 'يأتي من MeayarProvider.'],
        [<C>Icon Left / Icon Right</C>, <C>iconStart / iconEnd</C>, 'تنعكس في العربية، فاليسار ليس يساراً دائماً.'],
      ]}
    />
    <H2>الأيقونات</H2>
    <P>
      مكتبة الأيقونات في فيجما هي Remix Icon، فالكود يستخدم الحزمة الرسمية <C>@remixicon/react</C> بالأسماء نفسها: <C>arrow-right-line</C> في
      فيجما هي <C>RiArrowRightLine</C>. مرّرها كمكوّن وليس كعنصر:
    </P>
    <CodeBlock
      code={`import { RiDownloadLine } from '@remixicon/react';

<Button iconStart={RiDownloadLine}>تحميل</Button>   // ✓
<Button iconStart={<RiDownloadLine />}>تحميل</Button> // ✗`}
    />
  </>
);

export const RtlPage = () => (
  <>
    <PageHeader
      title="العربية والاتجاه"
      en="RTL"
      description="لا توجد خاصية rtl في أي مكوّن. الاتجاه يأتي من اللغة، والتنسيقات تُكتب بالخصائص المنطقية فتنعكس تلقائياً."
    />
    <Callout title="جرّبها الآن">
      <p>زر «ع / EN» في الشريط العلوي يقلب اتجاه كل المعاينات في الموقع.</p>
    </Callout>
    <H2>اكتب بالخصائص المنطقية</H2>
    <P>في كودك أنت أيضاً، استخدم «البداية والنهاية» بدل «اليسار واليمين»:</P>
    <DataTable
      head={['بدل', 'استخدم']}
      rows={[
        [<C>margin-left</C>, <C>margin-inline-start</C>],
        [<C>padding-right</C>, <C>padding-inline-end</C>],
        [<C>left: 0</C>, <C>inset-inline-start: 0</C>],
        [<C>text-align: left</C>, <C>text-align: start</C>],
        [<C>border-left</C>, <C>border-inline-start</C>],
      ]}
    />
    <H2>الأيقونات الاتجاهية</H2>
    <P>
      الأسهم وعلامات «التالي» و«رجوع» تشير إلى اتجاه القراءة، فتنقلب في العربية. الأيقونات غير الاتجاهية (بحث، تحميل، إعدادات) تبقى كما هي.
    </P>
    <CodeBlock
      code={`<Icon icon={RiArrowRightLine} flipInRtl />
<Button iconEnd={RiArrowRightLine}>التالي</Button>   // iconEnd تنقلب تلقائياً`}
    />
    <H2>الأرقام والنصوص اللاتينية</H2>
    <UL>
      <li>
        حقول الجوال والبريد والروابط تبقى من اليسار لليمين داخل الواجهة العربية، والبادئات مثل <C>+963</C> لا تنقلب.
      </li>
      <li>
        استخدم <C>useDirection()</C> عندما تحتاج الاتجاه في JavaScript، مثل اتجاه حركة سلايدر.
      </li>
      <li>
        React Aria يضبط مفاتيح الأسهم: السهم الأيسر في العربية ينتقل للعنصر التالي.
      </li>
    </UL>
  </>
);

export const ThemingPage = () => (
  <>
    <PageHeader
      title="الوضع الداكن والخطوط"
      en="Theming"
      description="الثيم والخط يُضبطان بخاصيتين في MeayarProvider، ويمكن تطبيقهما على جزء من الصفحة فقط."
    />
    <H2>الوضع الداكن</H2>
    <CodeBlock
      code={`<MeayarProvider theme="dark">…</MeayarProvider>
<MeayarProvider theme="system">…</MeayarProvider>   // يتبع إعداد الجهاز`}
    />
    <P>
      ألوان مجموعة Semantic لها قيمتان في فيجما (Light و Dark). المكونات تستخدم هذه الطبقة فقط، فتتبدل كلها عند تغيير الثيم.
    </P>
    <Callout type="warning" title="ملاحظة من فيجما">
      <p>
        بعض ألوان Component Colors القديمة (Button، Input، Tags…) مربوطة بالـ Primitives مباشرة. في الوضع الداكن يعيد الكود ربطها بطبقة Semantic
        تلقائياً، والوضع الفاتح مطابق لفيجما تماماً. الحل الدائم ربطها بـ Semantic داخل فيجما.
      </p>
    </Callout>
    <H2>تخصيص الألوان</H2>
    <P>كل لون متغير CSS يمكن تغييره لجزء من الصفحة دون تعديل المكونات:</P>
    <CodeBlock
      lang="css"
      code={`.campaign {
  --color-background-brand: var(--color-tertiary-sy-300);
  --button-background-brand-primary-default: var(--color-tertiary-sy-300);
}`}
    />
    <H2>الخط</H2>
    <CodeBlock code={`<MeayarProvider font="ibm">…</MeayarProvider>   // IBM Plex Sans Arabic`} />
    <P>
      أحجام الخطوط تتغير تلقائياً حسب عرض الشاشة (Desktop، و Tablet حتى 1023px، و Mobile حتى 767px) كما في مجموعة Typography بفيجما.
    </P>
  </>
);

export const FigmaPage = () => (
  <>
    <PageHeader
      title="المزامنة مع فيجما"
      en="Figma sync"
      description="فيجما مرجع التصميم، والكود هو المصدر الذي يستخدمه المطورون. التوكنز هي العقد بينهما."
    />
    <Steps>
      <Step title="ثبّت إضافة التصدير (مرة واحدة)">
        <P>
          في فيجما: Plugins ← Development ← Import plugin from manifest… واختر <C>packages/tokens/figma-plugin/manifest.json</C>.
        </P>
      </Step>
      <Step title="صدّر التوكنز">
        <P>
          شغّل <strong>MEAYAR Token Export</strong> في ملف Foundations، ونزّل الملفات الستة، وضعها في <C>packages/tokens/src/</C>.
        </P>
      </Step>
      <Step title="ابنِ وراجع الفرق">
        <CodeBlock lang="bash" code={`pnpm tokens\ngit diff packages/tokens/dist/tokens.css`} />
        <P>أي اسم توكن تغيّر يظهر في الفرق. تغيير الاسم بعد النشر تغيير كاسر للمطورين، فراجعه قبل الدمج.</P>
      </Step>
    </Steps>
    <H2>لماذا إضافة وليس REST API؟</H2>
    <P>
      واجهة Variables في REST API متاحة لخطة Enterprise فقط. الإضافة تعمل على أي خطة، وتصدّر الصيغة نفسها التي يقرؤها سكربت البناء.
    </P>
  </>
);
