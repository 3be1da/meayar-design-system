import { ComponentDoc } from './ComponentDoc';
import { C } from '../site/Doc';

const RAC = 'https://react-spectrum.adobe.com/react-aria/';

export const ButtonPage = () => (
  <ComponentDoc
    title="زر"
    en="Button"
    figma="Button · 480 variant"
    aria={{ name: 'Button', url: RAC + 'Button.html' }}
    description="ينفّذ إجراءً عند الضغط. استخدم زراً أساسياً واحداً في كل منطقة، والثانوي أو المحدّد للإجراءات البديلة، والرابط للإجراءات الأقل أهمية."
    demo="button-demo"
    imports={`import { Button } from '@meayar/react';`}
    usage={`<Button onPress={() => submit()}>إرسال الطلب</Button>`}
    examples={[
      { title: 'المستويات', description: <>خاصية <C>hierarchy</C> تقابل Hierarchy في فيجما.</>, name: 'button-hierarchies' },
      { title: 'اللون الرمادي', description: <>للإجراءات المحايدة داخل الجداول والنوافذ: <C>color="gray"</C>.</>, name: 'button-gray' },
      { title: 'المقاسات', description: 'XL 60 · LG 48 · MD 44 · SM 32 · XS 26 بكسل.', name: 'button-sizes' },
      { title: 'مع أيقونات', description: <><C>iconStart</C> و<C>iconEnd</C> تتبع اتجاه القراءة بدل يسار ويمين.</>, name: 'button-icons' },
      { title: 'أيقونة فقط', name: 'button-icon-only' },
      { title: 'حالة التحميل', description: 'اضغط الزر لرؤية الحالة.', name: 'button-pending' },
    ]}
    a11y={[
      <>يُفعَّل بالضغط وبمفتاحي <C>Enter</C> و<C>Space</C>، وحلقة التركيز تظهر عند استخدام لوحة المفاتيح فقط.</>,
      <>استخدم <C>onPress</C> بدل <C>onClick</C>: يوحّد اللمس والفأرة ولوحة المفاتيح.</>,
      <>زر الأيقونة فقط يحتاج <C>aria-label</C> يصف الإجراء.</>,
      <>في حالة <C>isPending</C> يبقى التركيز على الزر ويُعلَن «جارٍ التحميل» لقارئ الشاشة.</>,
      <>المعطّل بـ <C>isDisabled</C> يُخرج من ترتيب التنقل. إذا كان المستخدم يحتاج معرفة السبب، اشرحه بنص قريب بدل التعطيل.</>,
    ]}
    props={['Button']}
    tokens="Button/"
  />
);

export const LinkPage = () => (
  <ComponentDoc
    title="رابط"
    en="Link"
    aria={{ name: 'Link', url: RAC + 'Link.html' }}
    description="رابط نصي داخل الفقرات وللتنقل بين الصفحات. ألوانه من توكنز Link في فيجما (عادي، مرور، تمت زيارته، معطّل). المكوّن نفسه غير مرسوم في فيجما بعد."
    demo="link-demo"
    imports={`import { Link } from '@meayar/react';`}
    usage={`<Link href="/privacy">سياسة الخصوصية</Link>`}
    examples={[{ title: 'روابط خارجية ومقاسات', name: 'link-external', align: 'start' }]}
    a11y={[
      'اكتب نص الرابط بحيث يُفهم وحده خارج السياق: «سياسة الخصوصية» بدل «اضغط هنا».',
      <>الروابط الخارجية بـ <C>external</C> تُفتح في تبويب جديد مع أيقونة توضّح ذلك.</>,
      'الخط تحت الرابط دائم، فلا يعتمد تمييزه على اللون وحده.',
    ]}
    props={['Link']}
    tokens="Link/"
  />
);

export const TextFieldPage = () => (
  <ComponentDoc
    title="حقل نصي"
    en="Text Field"
    figma="Input · 120 variant"
    aria={{ name: 'TextField', url: RAC + 'TextField.html' }}
    description="حقل إدخال مع عنوان ونص مساعد ورسالة خطأ. يغطي أنواع Input في فيجما: الاسم، البحث، كلمة المرور، الجوال، المبلغ، النسخ، الرابط، والنص الطويل."
    demo="text-field-demo"
    imports={`import { TextField } from '@meayar/react';`}
    usage={`<TextField
  label="الاسم الكامل"
  description="كما يظهر في الهوية"
  isRequired
/>`}
    examples={[
      {
        title: 'التحقق من القيمة',
        description: <>دالة <C>validate</C> تعيد رسالة الخطأ أو <C>null</C>. الرسالة تحل محل النص المساعد.</>,
        name: 'text-field-validation',
      },
      {
        title: 'الأنواع',
        description: <>الأرقام والبريد والروابط تبقى من اليسار لليمين داخل الواجهة العربية، و<C>+963</C> لا تنقلب إلى <C>963+</C>.</>,
        name: 'text-field-types',
        minHeight: 560,
      },
      { title: 'نص طويل', name: 'text-field-textarea' },
    ]}
    a11y={[
      'العنوان والنص المساعد ورسالة الخطأ مربوطة بالحقل تلقائياً، فيقرؤها قارئ الشاشة عند التركيز.',
      <>الحقل الإلزامي يُعلَن «مطلوب»، والنجمة الحمراء مخفية عن قارئ الشاشة لتجنب التكرار.</>,
      'زر إظهار كلمة المرور وزر النسخ لهما أسماء عربية وتتغير حسب الحالة.',
      <>لا تستخدم <C>placeholder</C> بديلاً عن العنوان: يختفي عند الكتابة.</>,
    ]}
    props={['TextField']}
    tokens="Input/"
  />
);

export const CheckboxPage = () => (
  <ComponentDoc
    title="مربع اختيار"
    en="Checkbox"
    figma="Form Control · Checkbox"
    aria={{ name: 'Checkbox', url: RAC + 'Checkbox.html' }}
    description="لاختيار خيار مستقل أو عدة خيارات من قائمة، أو للموافقة على شرط قبل الإرسال."
    demo="checkbox-demo"
    imports={`import { Checkbox, CheckboxGroup } from '@meayar/react';`}
    usage={`<Checkbox label="أوافق على الشروط" isRequired />`}
    examples={[
      { title: 'مجموعة', name: 'checkbox-group', align: 'start' },
      { title: 'تحديد جزئي', description: <>«كل المستندات» تكون <C>isIndeterminate</C> عند اختيار بعضها فقط.</>, name: 'checkbox-indeterminate', align: 'start' },
    ]}
    a11y={[
      <>يُبدَّل بمفتاح <C>Space</C>. المجموعة تُعلَن بعنوانها، ورسالة الخطأ مربوطة بها.</>,
      'منطقة الضغط تشمل النص كاملاً، وليس المربع فقط.',
      'الحالة الجزئية تُعلَن «محدد جزئياً» لقارئ الشاشة.',
    ]}
    props={['Checkbox', 'CheckboxGroup']}
  />
);

export const RadioGroupPage = () => (
  <ComponentDoc
    title="أزرار اختيار"
    en="Radio Group"
    figma="Form Control · Radio"
    aria={{ name: 'RadioGroup', url: RAC + 'RadioGroup.html' }}
    description="لاختيار خيار واحد فقط من مجموعة قصيرة يراها المستخدم كلها. إذا زادت الخيارات عن 5 فاستخدم قائمة منسدلة."
    demo="radio-group-demo"
    imports={`import { RadioGroup, Radio } from '@meayar/react';`}
    usage={`<RadioGroup label="نوع الهوية" defaultValue="national">
  <Radio value="national" label="بطاقة شخصية" />
  <Radio value="passport" label="جواز سفر" />
</RadioGroup>`}
    examples={[{ title: 'أفقي', name: 'radio-group-horizontal' }]}
    a11y={[
      'المجموعة كلها نقطة تركيز واحدة في ترتيب Tab، وتتنقل الأسهم بين الخيارات.',
      'في العربية، السهم الأيسر ينتقل إلى الخيار التالي لأنه اتجاه القراءة.',
    ]}
    props={['RadioGroup', 'Radio']}
  />
);

export const SwitchPage = () => (
  <ComponentDoc
    title="مفتاح تبديل"
    en="Switch"
    figma="Form Control · Toggle"
    aria={{ name: 'Switch', url: RAC + 'Switch.html' }}
    description="لتشغيل إعداد أو إيقافه، ويُطبَّق التغيير فوراً دون زر حفظ."
    demo="switch-demo"
    imports={`import { Switch } from '@meayar/react';`}
    usage={`<Switch label="إشعارات الجوال" onChange={setEnabled} />`}
    examples={[]}
    a11y={[
      <>يُعلَن بدور <C>switch</C> وحالة «تشغيل/إيقاف»، ويُبدَّل بمفتاح <C>Space</C>.</>,
      'المقبض يتحرك نحو نهاية السطر في الاتجاهين، فيبقى «التشغيل» في جهة واحدة منطقياً.',
    ]}
    props={['Switch']}
  />
);

export const AlertPage = () => (
  <ComponentDoc
    title="تنبيه"
    en="Alert"
    figma="Alert"
    description="شريط رسالة على مستوى الصفحة لإعلان أو تحديث أو تحذير، مع إجراءات اختيارية وزر إغلاق."
    demo="alert-demo"
    imports={`import { Alert } from '@meayar/react';`}
    usage={`<Alert icon={RiInformationLine} onClose={dismiss}>
  تم تحديث سياسة الخصوصية.
</Alert>`}
    examples={[{ title: 'الألوان', name: 'alert-variants' }]}
    a11y={[
      <>دوره الافتراضي <C>status</C>: يُقرأ دون مقاطعة المستخدم.</>,
      <>استخدم <C>urgent</C> (دور <C>alert</C>) فقط للأخطاء التي تتطلب انتباهاً فورياً.</>,
      'زر الإغلاق له اسم «إغلاق».',
    ]}
    props={['Alert']}
    tokens="Alerts/"
  />
);

export const TagPage = () => (
  <ComponentDoc
    title="وسم"
    en="Tag"
    figma="Tag · 63 variant"
    description="وسم قصير لحالة طلب أو تصنيف. اكتب الحالة نصاً دائماً، ولا تعتمد على اللون وحده."
    demo="tag-demo"
    imports={`import { Tag } from '@meayar/react';`}
    usage={`<Tag color="green">مكتمل</Tag>`}
    examples={[
      { title: 'الألوان والمستويات', description: '3 مستويات × 7 ألوان، مطابقة لفيجما.', name: 'tag-colors' },
      { title: 'قابل للإزالة', description: 'لعوامل التصفية. اضغط × لإزالة الوسم.', name: 'tag-removable' },
    ]}
    a11y={[
      <>زر الإزالة له اسم افتراضي «إغلاق»؛ مرّر <C>removeLabel</C> لاسم أوضح مثل «إزالة دمشق».</>,
      'الوسم نص عادي وليس عنصراً تفاعلياً، إلا زر الإزالة.',
    ]}
    props={['Tag']}
    tokens="Tags/"
  />
);

export const AvatarPage = () => (
  <ComponentDoc
    title="صورة المستخدم"
    en="Avatar"
    figma="Avatar · 60 variant"
    description="صورة الشخص، أو أحرفه الأولى، أو أيقونة بديلة. إذا فشل تحميل الصورة تظهر الأحرف الأولى تلقائياً."
    demo="avatar-demo"
    imports={`import { Avatar } from '@meayar/react';`}
    usage={`<Avatar src={user.photo} name={user.name} status="online" />`}
    examples={[{ title: 'المقاسات', description: 'من 24 إلى 128 بكسل.', name: 'avatar-sizes' }]}
    a11y={['يُعلَن الاسم والحالة معاً، مثل «سارة يوسف، متصل».', 'الصورة نفسها زخرفية داخل العنصر، فلا يتكرر الاسم.']}
    props={['Avatar']}
    tokens="Avatars/"
  />
);

export const TooltipPage = () => (
  <ComponentDoc
    title="تلميح"
    en="Tooltip"
    figma="Tooltip · 96 variant"
    aria={{ name: 'Tooltip', url: RAC + 'Tooltip.html' }}
    description="معلومة قصيرة تظهر عند المرور أو التركيز. لا تضع فيه معلومات يحتاجها المستخدم لإكمال المهمة."
    demo="tooltip-demo"
    imports={`import { Tooltip } from '@meayar/react';`}
    usage={`<Tooltip title="رقم الطلب" description="تجده في رسالة التأكيد.">
  <Button iconOnly iconStart={RiQuestionLine} aria-label="مساعدة" />
</Tooltip>`}
    examples={[]}
    a11y={[
      'يظهر عند التركيز بلوحة المفاتيح كما عند المرور، ويُغلق بمفتاح Escape.',
      'نص التلميح يُربط بالعنصر كوصف، فيقرؤه قارئ الشاشة بعد اسم الزر.',
      'لا يظهر على اللمس؛ لا تجعله المصدر الوحيد للمعلومة على الجوال.',
    ]}
    props={['Tooltip']}
  />
);

export const SpinnerPage = () => (
  <ComponentDoc
    title="مؤشر تحميل"
    en="Spinner"
    figma="Spinner · 12 variant"
    aria={{ name: 'ProgressBar', url: RAC + 'ProgressBar.html' }}
    description="لعمليات تستغرق أقل من بضع ثوانٍ ولا يُعرف مداها. للعمليات الأطول استخدم شريط تقدّم."
    demo="spinner-demo"
    imports={`import { Spinner } from '@meayar/react';`}
    usage={`<Spinner label="جارٍ تحميل البيانات…" />`}
    examples={[{ title: 'على خلفية داكنة', name: 'spinner-inverse' }]}
    a11y={['يُعلَن بدور progressbar واسم «جارٍ التحميل» إذا لم يكن له نص ظاهر.', 'تبطؤ الحركة عند تفعيل «تقليل الحركة» في النظام.']}
    props={['Spinner']}
    tokens="Spinner/"
  />
);

export const DividerPage = () => (
  <ComponentDoc
    title="فاصل"
    en="Divider"
    figma="Divider · 8 variant"
    aria={{ name: 'Separator', url: RAC + 'Separator.html' }}
    description="خط يفصل بين مجموعات المحتوى، أفقياً أو عمودياً، مع نص اختياري."
    demo="divider-demo"
    imports={`import { Divider } from '@meayar/react';`}
    usage={`<Divider type="label">أو</Divider>`}
    examples={[]}
    a11y={[<>يُعلَن بدور <C>separator</C>. لا تستخدمه للتباعد فقط؛ استخدم <C>gap</C> بدلاً منه.</>]}
    props={['Divider']}
    tokens="Divider/"
  />
);

/* ---------------- Batch 2 ---------------- */

export const SelectPage = () => (
  <ComponentDoc
    title="قائمة اختيار"
    en="Select"
    figma="Select · 42 variant"
    aria={{ name: 'Select', url: RAC + 'Select.html' }}
    description="لاختيار خيار واحد من قائمة طويلة. للخيارات القليلة (حتى 5) استخدم أزرار الاختيار لأنها تظهر كلها دون نقرة."
    demo="select-demo"
    imports={`import { Select, SelectItem } from '@meayar/react';`}
    usage={`<Select label="المحافظة" onSelectionChange={setCity}>
  <SelectItem id="damascus">دمشق</SelectItem>
  <SelectItem id="aleppo">حلب</SelectItem>
</Select>`}
    examples={[
      { title: 'من بيانات مع وصف', description: <>مرّر <C>items</C> ودالة عرض، و<C>selectedKey</C> للتحكم بالقيمة.</>, name: 'select-controlled' },
      { title: 'خطأ ومعطّل', name: 'select-invalid' },
    ]}
    a11y={[
      'يُفتح بالمسافة أو Enter أو الأسهم، والكتابة تقفز إلى أول خيار يبدأ بالحروف المكتوبة.',
      'الخيار المحدد يُعلَن مع العنوان، والقائمة تُغلق بـ Escape ويعود التركيز للحقل.',
      'Type = Search و Multiple في فيجما ستأتي كمكوّن ComboBox في إصدار لاحق.',
    ]}
    props={['Select', 'SelectItem']}
    tokens="Select/"
  />
);

export const TabsPage = () => (
  <ComponentDoc
    title="تبويبات"
    en="Tabs"
    figma="Tabs · Line, Pill"
    aria={{ name: 'Tabs', url: RAC + 'Tabs.html' }}
    description="للتبديل بين أقسام محتوى مرتبطة في الصفحة نفسها. لا تستخدمها للتنقل بين صفحات مختلفة."
    demo="tabs-demo"
    imports={`import { Tabs, TabList, Tab, TabPanel } from '@meayar/react';`}
    usage={`<Tabs>
  <TabList aria-label="تفاصيل الخدمة">
    <Tab id="overview">نظرة عامة</Tab>
    <Tab id="fees">الرسوم</Tab>
  </TabList>
  <TabPanel id="overview">…</TabPanel>
  <TabPanel id="fees">…</TabPanel>
</Tabs>`}
    examples={[{ title: 'نمط Pill مع أيقونات', name: 'tabs-pill' }]}
    a11y={[
      <>القائمة تحتاج <C>aria-label</C> يصف المجموعة.</>,
      'Tab ينقل التركيز إلى التبويب المحدد ثم إلى محتواه؛ الأسهم تتنقل بين التبويبات وتتبع اتجاه القراءة.',
      'على الشاشات الضيقة يمكن تمرير التبويبات أفقياً.',
    ]}
    props={['Tabs', 'Tab']}
    tokens="Tabs/"
  />
);

export const ModalPage = () => (
  <ComponentDoc
    title="نافذة منبثقة"
    en="Modal"
    figma="Modal · 32 variant"
    aria={{ name: 'Modal', url: RAC + 'Modal.html' }}
    description="لتأكيد إجراء مهم أو لإدخال قصير دون مغادرة الصفحة. تمنع التفاعل مع الصفحة حتى تُغلق، فاستخدمها بقلّة."
    demo="modal-demo"
    imports={`import { Modal, ModalTrigger } from '@meayar/react';`}
    usage={`<ModalTrigger>
  <Button>إرسال</Button>
  <Modal
    title="تأكيد الإرسال"
    actions={(close) => <Button onPress={close}>تأكيد</Button>}
  />
</ModalTrigger>`}
    examples={[
      {
        title: 'تأكيد حذف',
        description: <>تحكّم بها عبر <C>isOpen</C>، واستخدم <C>role="alertdialog"</C> و<C>tone="danger"</C> للإجراءات التي لا يمكن التراجع عنها.</>,
        name: 'modal-danger',
      },
    ]}
    a11y={[
      'التركيز ينتقل إلى النافذة عند فتحها ويبقى داخلها، ويعود إلى الزر الذي فتحها عند الإغلاق.',
      'تُغلق بـ Escape أو بالنقر خارجها (يمكن إيقاف ذلك بـ isDismissable={false}).',
      'العنوان يصبح اسم النافذة لقارئ الشاشة، وبقية الصفحة تُخفى عنه أثناء فتحها.',
    ]}
    props={['Modal']}
    tokens="Modals/"
  />
);

export const AccordionPage = () => (
  <ComponentDoc
    title="أكورديون"
    en="Accordion"
    figma="Accordion · 20 variant"
    aria={{ name: 'DisclosureGroup', url: RAC + 'DisclosureGroup.html' }}
    description="أقسام قابلة للطي لمحتوى طويل يقرأ المستخدم جزءاً منه فقط، مثل الأسئلة الشائعة."
    demo="accordion-demo"
    imports={`import { Accordion, AccordionItem } from '@meayar/react';`}
    usage={`<Accordion>
  <AccordionItem id="time" title="كم تستغرق المعالجة؟">
    3 أيام عمل.
  </AccordionItem>
</Accordion>`}
    examples={[{ title: 'عدة أقسام مفتوحة وبلا فواصل', name: 'accordion-multiple' }]}
    a11y={[
      <>كل عنوان زر داخل عنوان صفحة (<C>h3</C> افتراضياً)، فيظهر في قائمة العناوين لقارئ الشاشة. غيّره بـ <C>headingLevel</C>.</>,
      <>حالة الفتح تُعلَن عبر <C>aria-expanded</C>.</>,
      'لا تخفِ معلومات ضرورية لإكمال المهمة داخل قسم مطوي.',
    ]}
    props={['Accordion', 'AccordionItem']}
  />
);

export const BreadcrumbsPage = () => (
  <ComponentDoc
    title="مسار التنقل"
    en="Breadcrumb"
    figma="Breadcrumb · 16 variant"
    aria={{ name: 'Breadcrumbs', url: RAC + 'Breadcrumbs.html' }}
    description="يوضّح مكان الصفحة في هيكل الموقع ويسهّل الرجوع لمستوى أعلى. يوضع أعلى الصفحة تحت الشريط الرئيسي."
    demo="breadcrumbs-demo"
    imports={`import { Breadcrumbs } from '@meayar/react';`}
    usage={`<Breadcrumbs
  items={[
    { label: 'الرئيسية', href: '/' },
    { label: 'الخدمات', href: '/services' },
    { label: 'تجديد الهوية' },
  ]}
/>`}
    examples={[]}
    a11y={[
      'داخل nav باسم «مسار التنقل»، والعنصر الأخير يُعلَن «الصفحة الحالية».',
      'الفواصل زخرفية ومخفية عن قارئ الشاشة، وتشير لاتجاه القراءة.',
      <>لراوترات مثل Next.js مرّر <C>onNavigate</C>.</>,
    ]}
    props={['Breadcrumbs']}
  />
);

export const PaginationPage = () => (
  <ComponentDoc
    title="ترقيم الصفحات"
    en="Pagination"
    figma="Pagination · Default, Minimal"
    description="للتنقل بين صفحات النتائج في الجداول والقوائم الطويلة."
    demo="pagination-demo"
    imports={`import { Pagination } from '@meayar/react';`}
    usage={`<Pagination page={page} totalPages={24} onChange={setPage} />`}
    examples={[{ title: 'مختصر', description: 'للمساحات الضيقة والجوال.', name: 'pagination-minimal' }]}
    a11y={[
      'داخل nav باسم «ترقيم الصفحات»، والصفحة الحالية عليها aria-current="page".',
      'كل رقم يُعلَن «صفحة 3» وليس «3» فقط.',
      'على الجوال يختفي نص «السابق/التالي» بصرياً ويبقى لقارئ الشاشة.',
    ]}
    props={['Pagination']}
    tokens="Pagination/"
  />
);

export const ProgressPage = () => (
  <ComponentDoc
    title="شريط التقدم"
    en="Progress"
    figma="Progress · Bar, Circle, Semicircle"
    aria={{ name: 'ProgressBar', url: RAC + 'ProgressBar.html' }}
    description="يعرض نسبة إكمال مهمة معروفة المدى، مثل رفع ملف أو اكتمال ملف شخصي. للانتظار غير المحدد استخدم مؤشر التحميل."
    demo="progress-demo"
    imports={`import { Progress } from '@meayar/react';`}
    usage={`<Progress label="رفع المستندات" value={40} />`}
    examples={[{ title: 'دائري', name: 'progress-circle' }]}
    a11y={['يُعلَن بدور progressbar مع النسبة الحالية.', <>استخدم <C>valueLabel</C> لنص أوضح من النسبة، مثل «3 من 5 مستندات».</>, 'شريط التقدم يمتلئ من بداية السطر: من اليمين في العربية.']}
    props={['Progress']}
    tokens="Progress Bar/"
  />
);

export const SkeletonPage = () => (
  <ComponentDoc
    title="هيكل التحميل"
    en="Skeleton"
    figma="Skeleton · Text, List Item, Card"
    description="أشكال مؤقتة بنفس مكان المحتوى وحجمه أثناء التحميل، فلا تقفز الصفحة عند ظهوره."
    demo="skeleton-demo"
    imports={`import { Skeleton } from '@meayar/react';`}
    usage={`<div aria-busy={loading}>
  {loading ? <Skeleton variant="card" /> : <Card … />}
</div>`}
    examples={[{ title: 'أشكال', name: 'skeleton-shapes' }]}
    a11y={[<>مخفي عن قارئ الشاشة. ضع <C>aria-busy</C> على المنطقة التي تُحمَّل.</>, 'الحركة تتوقف عند تفعيل «تقليل الحركة».']}
    props={['Skeleton']}
    tokens="Skeleton/"
  />
);

export const ToastPage = () => (
  <ComponentDoc
    title="إشعار مؤقت"
    en="Toast"
    figma="Toast · 8 variant"
    description="رسالة قصيرة تؤكد نتيجة إجراء ثم تختفي. للأخطاء التي تمنع المتابعة استخدم تنبيهاً داخل الصفحة."
    demo="toast-demo"
    imports={`import { Toaster, toast } from '@meayar/react';`}
    usage={`// مرة واحدة في جذر التطبيق
<MeayarProvider>
  <App />
  <Toaster />
</MeayarProvider>

// من أي مكان
toast({ type: 'success', title: 'تم إرسال الطلب' });`}
    examples={[]}
    a11y={[
      'الإشعارات داخل منطقة باسم «الإشعارات» تُقرأ تلقائياً؛ الأخطاء بدور alert والباقي status.',
      'يختفي بعد 5 ثوانٍ، ويتوقف العدّ عند المرور أو التركيز عليه. الأخطاء تبقى حتى تُغلق.',
      'لا تضع فيه إجراءً وحيداً لا يوجد في مكان آخر: قد يختفي قبل أن يصل إليه المستخدم.',
    ]}
    props={['Toaster']}
    tokens="Toast/"
  />
);

export const OtpPage = () => (
  <ComponentDoc
    title="رمز التحقق"
    en="OTP Input"
    figma="OTP Input · 16 variant"
    description="خانات إدخال الرمز المرسل برسالة نصية. يدعم اللصق، والتعبئة التلقائية من الرسائل في iOS وأندرويد، والأرقام العربية."
    demo="otp-demo"
    imports={`import { OTPInput } from '@meayar/react';`}
    usage={`<OTPInput label="رمز التحقق" onComplete={verify} />`}
    examples={[{ title: '4 أرقام ومعطّل', name: 'otp-four' }]}
    a11y={[
      'الخانات داخل مجموعة باسم العنوان، وكل خانة تُعلَن «الرقم 2 من 6».',
      'الأرقام تُقرأ من اليسار لليمين حتى في الواجهة العربية، كما تظهر في الرسالة.',
      'جرّب في المثال الرمز 123456 للنجاح، وأي رمز آخر لرؤية حالة الخطأ.',
    ]}
    props={['OTPInput']}
    tokens="OTP Input/"
  />
);

export const DropdownPage = () => (
  <ComponentDoc
    title="قائمة منسدلة"
    en="Dropdown Menu"
    figma="Dropdown Menu"
    aria={{ name: 'Menu', url: RAC + 'Menu.html' }}
    description="قائمة إجراءات تُفتح من زر، مثل إجراءات صف في جدول. لاختيار قيمة في نموذج استخدم قائمة الاختيار."
    demo="dropdown-demo"
    imports={`import { DropdownMenu, MenuItem, MenuSeparator } from '@meayar/react';`}
    usage={`<DropdownMenu trigger={<Button>إجراءات</Button>} onAction={run}>
  <MenuItem id="edit">تعديل</MenuItem>
  <MenuItem id="delete" destructive>حذف</MenuItem>
</DropdownMenu>`}
    examples={[]}
    a11y={['الأسهم تتنقل بين العناصر والكتابة تقفز إليها، و Escape يغلق ويعيد التركيز للزر.', 'العناصر الخطرة بلون أحمر ونص واضح مثل «حذف الطلب»، وليس اللون وحده.']}
    props={['DropdownMenu', 'MenuItem']}
    tokens="Dropdown Menu/"
  />
);

export const StepperPage = () => (
  <ComponentDoc
    title="خطوات"
    en="Stepper"
    figma="Stepper · Horizontal, Vertical"
    description="يعرض مراحل نموذج متعدد الخطوات وموقع المستخدم فيه. يتحول للعمودي تلقائياً على الجوال."
    demo="stepper-demo"
    imports={`import { Stepper } from '@meayar/react';`}
    usage={`<Stepper
  current={1}
  steps={[{ title: 'البيانات' }, { title: 'المستندات' }, { title: 'الدفع' }]}
/>`}
    examples={[{ title: 'عمودي لتتبّع حالة طلب', name: 'stepper-vertical', align: 'start' }]}
    a11y={['قائمة مرتبة، والخطوة الحالية عليها aria-current="step".', 'كل خطوة تُعلَن برقمها وحالتها: «الخطوة 1، مكتملة».']}
    props={['Stepper']}
    tokens="Stepper/"
  />
);

export const EmptyStatePage = () => (
  <ComponentDoc
    title="حالة فارغة"
    en="Empty State"
    figma="Empty State · No Data, No Results, Error"
    description="ما يظهر مكان المحتوى عندما لا توجد بيانات أو نتائج، أو عند حدوث خطأ. يشرح السبب ويقترح الخطوة التالية."
    demo="empty-demo"
    imports={`import { EmptyState } from '@meayar/react';`}
    usage={`<EmptyState type="no-results" description="جرّب كلمات أخرى." />`}
    examples={[{ title: 'لا نتائج وخطأ', name: 'empty-types' }]}
    a11y={['العنوان عنوان صفحة حقيقي (h3 افتراضياً).', 'نوع error يُعلَن فوراً بدور alert.']}
    props={['EmptyState']}
    tokens="Empty State/"
  />
);

export const CardPage = () => (
  <ComponentDoc
    title="بطاقة"
    en="Card"
    figma="Card · 16 variant"
    description="تجمع محتوى مرتبطاً: صورة أو أيقونة، عنوان، وصف، تفاصيل، وإجراءات. مناسبة لقوائم الخدمات والأخبار."
    demo="card-demo"
    imports={`import { Card } from '@meayar/react';`}
    usage={`<Card
  icon={RiPassportLine}
  title="تجديد جواز السفر"
  description="…"
  href="/services/passport"
/>`}
    examples={[{ title: 'بطاقات قابلة للنقر', description: <>مع <C>href</C> تصبح البطاقة كلها قابلة للنقر.</>, name: 'card-link' }]}
    a11y={['البطاقة القابلة للنقر رابط واحد باسم العنوان، وليس رابطاً لكل جزء منها.', <>لا تجمع <C>href</C> مع أزرار داخل البطاقة نفسها.</>]}
    props={['Card']}
    tokens="Card/"
  />
);

export const TablePage = () => (
  <ComponentDoc
    title="جدول"
    en="Table"
    figma="Table · Default, Empty"
    aria={{ name: 'Table', url: RAC + 'Table.html' }}
    description="لعرض بيانات متعددة الأعمدة يقارن المستخدم بينها، مع الترتيب وتحديد الصفوف. على الشاشات الضيقة يُمرَّر أفقياً."
    demo="table-demo"
    imports={`import { Table, TableHeader, Column, TableBody, Row, Cell } from '@meayar/react';`}
    usage={`<Table aria-label="الطلبات">
  <TableHeader>
    <Column isRowHeader>الطلب</Column>
    <Column>الحالة</Column>
  </TableHeader>
  <TableBody>
    <Row id="1043">
      <Cell>تجديد جواز</Cell>
      <Cell>مكتمل</Cell>
    </Row>
  </TableBody>
</Table>`}
    examples={[{ title: 'جدول فارغ', description: <><C>renderEmptyState</C> مع مكوّن الحالة الفارغة.</>, name: 'table-empty' }]}
    a11y={[
      <>الجدول يحتاج <C>aria-label</C>، وعمود واحد عليه <C>isRowHeader</C> ليُعلَن اسم الصف.</>,
      'الأسهم تتنقل بين الخلايا، والمسافة تحدد الصف، وEnter على رأس العمود يرتّبه.',
      'خانات التحديد لها أسماء مترجمة تلقائياً: «تحديد الكل» و«تحديد».',
      <>الأعمدة الرقمية بمحاذاة النهاية: <C>align="end"</C>.</>,
    ]}
    props={['Table', 'Column', 'Cell']}
    tokens="Table/"
  />
);

/* ---------------- Batch 3 ---------------- */

export const DatePickerPage = () => (
  <ComponentDoc
    title="منتقي التاريخ"
    en="Date Picker"
    figma="Date Picker · English, Arabic"
    aria={{ name: 'DatePicker', url: RAC + 'DatePicker.html' }}
    description="لإدخال تاريخ بالكتابة أو من التقويم. القيمة كائن تاريخ بلا منطقة زمنية، فلا يتغير اليوم عند الإرسال للخادم."
    demo="date-picker-demo"
    imports={`import { DatePicker } from '@meayar/react';
import { parseDate } from '@internationalized/date';`}
    usage={`<DatePicker
  label="تاريخ الموعد"
  value={date}
  onChange={setDate}   // date.toString() → "2026-11-04"
/>`}
    examples={[
      {
        title: 'حدود وأيام غير متاحة',
        description: <><C>minValue</C> و<C>maxValue</C> و<C>isDateUnavailable</C>. العطلة الأسبوعية تُحسب حسب اللغة.</>,
        name: 'date-picker-validation',
      },
    ]}
    a11y={[
      'كل جزء من التاريخ (اليوم، الشهر، السنة) يُكتب أو يُغيّر بالأسهم، ويُعلَن باسمه.',
      'التقويم شبكة تتنقل بالأسهم، والسهم الأيسر في العربية ينتقل لليوم التالي.',
      <>للتقويم الهجري استخدم <C>locale="ar-SY-u-ca-islamic-umalqura"</C> في MeayarProvider.</>,
    ]}
    props={['DatePicker']}
    tokens="Date Pickers/"
  />
);

export const FileUploadPage = () => (
  <ComponentDoc
    title="رفع الملفات"
    en="File Upload"
    figma="File Upload · Dropzone, File, Attach"
    aria={{ name: 'DropZone', url: RAC + 'DropZone.html' }}
    description="منطقة سحب وإفلات مع زر اختيار ملف، وقائمة بحالة كل ملف. التحقق من النوع والحجم يتم قبل الرفع."
    demo="file-upload-demo"
    imports={`import { FileUpload, FileItem } from '@meayar/react';`}
    usage={`<FileUpload
  label="المستندات"
  accept={['application/pdf']}
  maxSize={5 * 1024 * 1024}
  onFiles={upload}
  onReject={showErrors}
>
  {files.map((f) => <FileItem key={f.id} {...f} />)}
</FileUpload>`}
    examples={[{ title: 'حالات الملف', name: 'file-item-states' }]}
    a11y={[
      'المنطقة تعمل بلوحة المفاتيح ولقارئ الشاشة، وزر «اختر ملفاً» بديل كامل عن السحب.',
      'شريط التقدم لكل ملف يُعلَن بنسبته، وأزرار الإزالة والإعادة تحمل اسم الملف.',
      'اكتب الأنواع والحجم المسموح في النص المساعد قبل أن يختار المستخدم الملف.',
    ]}
    props={['FileUpload', 'FileItem']}
  />
);

export const SliderPage = () => (
  <ComponentDoc
    title="منزلق"
    en="Slider"
    figma="Slider · Single, Range"
    aria={{ name: 'Slider', url: RAC + 'Slider.html' }}
    description="لاختيار قيمة أو نطاق تقريبي بالسحب. إذا كانت القيمة الدقيقة مهمة، أضف حقلاً رقمياً بجانبه."
    demo="slider-demo"
    imports={`import { Slider } from '@meayar/react';`}
    usage={`<Slider label="مدة القرض" defaultValue={24} minValue={6} maxValue={60} />
<Slider label="نطاق السعر" defaultValue={[250000, 700000]} />`}
    examples={[]}
    a11y={[
      'الأسهم تغيّر القيمة وتتبع اتجاه القراءة، وHome/End تنتقل للطرفين.',
      <>المنزلق المزدوج يحتاج <C>thumbLabels</C> لتسمية كل مقبض.</>,
      <>استخدم <C>formatOptions</C> ليُعلَن «250 ألف» بدل «250000».</>,
    ]}
    props={['Slider']}
    tokens="Slider/"
  />
);

export const RatingPage = () => (
  <ComponentDoc
    title="التقييم"
    en="Rating"
    figma="Rating · 24 variant"
    description="لعرض متوسط تقييم الخدمة، أو لجمع تقييم المستخدم بالنجوم."
    demo="rating-demo"
    imports={`import { Rating } from '@meayar/react';`}
    usage={`<Rating label="قيّم الخدمة" onChange={setScore} />
<Rating isReadOnly value={4.5} showValue count={128} />`}
    examples={[]}
    a11y={[
      'التقييم التفاعلي مجموعة أزرار اختيار: «4 من 5»، وتتنقل بالأسهم.',
      'التقييم للعرض فقط يُعلَن قيمة واحدة: «التقييم 4.5 من 5».',
      'نصف النجمة ينعكس في العربية ليمتلئ من اليمين.',
    ]}
    props={['Rating']}
    tokens="Rating/"
  />
);

export const DrawerPage = () => (
  <ComponentDoc
    title="درج جانبي"
    en="Drawer"
    figma="Drawer · 4 variant"
    aria={{ name: 'Modal', url: RAC + 'Modal.html' }}
    description="لوحة تنزلق من جانب الشاشة للتنقل على الجوال، أو الفلاتر، أو التفاصيل دون مغادرة الصفحة."
    demo="drawer-demo"
    imports={`import { Drawer, DrawerTrigger } from '@meayar/react';`}
    usage={`<DrawerTrigger>
  <Button>الفلاتر</Button>
  <Drawer title="تصفية الخدمات" side="end">…</Drawer>
</DrawerTrigger>`}
    examples={[]}
    a11y={[
      <>الجانب منطقي: <C>start</C> هو اليمين في العربية واليسار في الإنجليزية.</>,
      'التركيز يبقى داخل الدرج، ويُغلق بـ Escape أو بالنقر خارجه، ويعود التركيز للزر.',
    ]}
    props={['Drawer']}
    tokens="Drawer/"
  />
);

export const ButtonGroupPage = () => (
  <ComponentDoc
    title="مجموعة أزرار"
    en="Button Group"
    figma="Button Group · 12 variant"
    aria={{ name: 'ToggleButtonGroup', url: RAC + 'ToggleButtonGroup.html' }}
    description="أزرار متصلة لاختيار طريقة عرض أو فترة زمنية. لتنفيذ إجراءات مختلفة استخدم أزراراً منفصلة."
    demo="button-group-demo"
    imports={`import { ButtonGroup, ButtonGroupItem } from '@meayar/react';`}
    usage={`<ButtonGroup aria-label="طريقة العرض" defaultSelectedKeys={['grid']}>
  <ButtonGroupItem id="list">قائمة</ButtonGroupItem>
  <ButtonGroupItem id="grid">شبكة</ButtonGroupItem>
</ButtonGroup>`}
    examples={[]}
    a11y={[
      'في الاختيار الفردي تُعلَن كأزرار اختيار، والأسهم تتنقل بينها.',
      <>المجموعة تحتاج <C>aria-label</C>، وزر الأيقونة فقط يحتاج <C>aria-label</C> خاصاً به.</>,
    ]}
    props={['ButtonGroup', 'ButtonGroupItem']}
  />
);

export const ServiceCardPage = () => (
  <ComponentDoc
    title="بطاقة خدمة"
    en="Service Card"
    figma="Service Card · 8 variant"
    description="بطاقة خدمة حكومية في دليل الخدمات: ما هي، وكم تستغرق، وكم تكلف، وأين تُقدَّم."
    demo="service-card-demo"
    imports={`import { ServiceCard } from '@meayar/react';`}
    usage={`<ServiceCard
  href="/services/birth"
  icon={RiFileList3Line}
  category="الأحوال المدنية"
  title="بيان قيد ولادة"
  meta={[{ icon: RiTimeLine, label: 'في نفس اليوم' }]}
/>`}
    examples={[]}
    a11y={['البطاقة رابط واحد باسم الخدمة، والنقر في أي مكان منها يفتحها.', 'الخدمة المتوقفة تُعرض معطّلة دون رابط، مع سبب واضح في الوصف.']}
    props={['ServiceCard']}
    tokens="Service Card/"
  />
);

export const DocumentPage = () => (
  <ComponentDoc
    title="مستند"
    en="Document"
    figma="Document · PDF, Word, Excel"
    description="رابط تحميل ملف مثل لائحة أو نموذج أو تقرير، مع نوعه وحجمه وتاريخه."
    demo="document-demo"
    imports={`import { Document } from '@meayar/react';`}
    usage={`<Document type="pdf" title="اللائحة التنفيذية" size="2.4 MB" href="/files/regulation.pdf" />`}
    examples={[]}
    a11y={['الصف كله رابط واحد، واسمه يتضمن النوع والحجم: «اللائحة التنفيذية (PDF · 2.4 MB)».', 'على الجوال يصبح زر التحميل أيقونة فقط.']}
    props={['Document']}
    tokens="Document/"
  />
);

export const StatPage = () => (
  <ComponentDoc
    title="إحصائية"
    en="Stat"
    figma="Stat · 64 variant"
    description="رقم رئيسي مع عنوانه ونسبة التغيّر، للوحات المؤشرات وصفحات الأداء."
    demo="stat-demo"
    imports={`import { Stat } from '@meayar/react';`}
    usage={`<Stat label="الطلبات المكتملة" value="12,480" change={{ value: '12%', direction: 'up' }} />`}
    examples={[]}
    a11y={[
      <>لون التغيّر يعتمد على المعنى وليس الاتجاه: انخفاض مدة المعالجة جيد، فمرّر <C>positive: true</C>.</>,
      'السهم يرافق اللون دائماً، فلا يعتمد المعنى على اللون وحده.',
    ]}
    props={['Stat']}
    tokens="Stats/"
  />
);

export const OfficialBannerPage = () => (
  <ComponentDoc
    title="شريط الجهة الرسمية"
    en="Official Banner"
    figma="Official Banner · 4 variant"
    aria={{ name: 'Disclosure', url: RAC + 'Disclosure.html' }}
    description="الشريط الأول أعلى كل صفحة حكومية، يوضّح أن الموقع رسمي ويشرح كيف يتحقق المستخدم من ذلك."
    demo="official-banner-demo"
    imports={`import { OfficialBanner } from '@meayar/react';`}
    usage={`<OfficialBanner />   // النص والنطاق الافتراضي: gov.sy`}
    examples={[]}
    a11y={['زر «كيف تتأكد؟» يُعلَن بحالته (مفتوح/مغلق).', 'النصوص الافتراضية بالعربية والإنجليزية حسب لغة MeayarProvider.']}
    props={['OfficialBanner']}
    tokens="Official Banner/"
  />
);

/* ---------------- Batch 4 ---------------- */

export const BadgePage = () => (
  <ComponentDoc
    title="شارة"
    en="Badge"
    figma="notification-badge"
    description="رقم صغير أو نقطة على أيقونة أو عنصر قائمة، لعدد الإشعارات أو الطلبات الجديدة."
    demo="badge-demo"
    imports={`import { Badge } from '@meayar/react';`}
    usage={`<Badge count={3} label="3 إشعارات جديدة">
  <Button iconOnly iconStart={RiNotification3Line} aria-label="الإشعارات" />
</Badge>`}
    examples={[]}
    a11y={[
      <>مرّر <C>label</C> ليقرأ قارئ الشاشة المعنى («3 إشعارات جديدة») بدل الرقم وحده.</>,
      'الأرقام فوق الحد تظهر «99+»، والصفر لا يظهر إلا مع showZero.',
      'الشارة تُعرض في الزاوية العليا من جهة النهاية: اليسار في العربية.',
    ]}
    props={['Badge']}
  />
);

export const PopoverPage = () => (
  <ComponentDoc
    title="نافذة عائمة"
    en="Popover"
    figma="Popover · توكنز الألوان"
    aria={{ name: 'Popover', url: RAC + 'Popover.html' }}
    description="محتوى تفاعلي يفتح بجانب زر: شرح قصير مع رابط، أو فلتر، أو نموذج صغير. على عكس التلميح، يفتح بالضغط ويمكن أن يحتوي أزراراً."
    demo="popover-demo"
    demoMinHeight={300}
    imports={`import { Popover, PopoverTrigger } from '@meayar/react';`}
    usage={`<PopoverTrigger>
  <Button>رسوم الخدمة</Button>
  <Popover title="رسوم تجديد جواز السفر">…</Popover>
</PopoverTrigger>`}
    examples={[{ title: 'الاتجاهات وبلا عنوان', description: <>بلا عنوان مرّر <C>aria-label</C>. <C>start</C> و<C>end</C> تنقلب تلقائياً في العربية.</>, name: 'popover-placement' }]}
    a11y={['ينتقل التركيز إلى داخلها عند الفتح، ويعود إلى الزر عند الإغلاق.', 'تُغلق بـ Escape أو بالنقر خارجها.', 'العنوان هو اسم النافذة لقارئ الشاشة.']}
    props={['Popover']}
    tokens="Popover/"
  />
);

export const NavbarPage = () => (
  <ComponentDoc
    title="شريط التنقل"
    en="Navbar"
    figma="Header (الروابط) · Navbar"
    description="الروابط الرئيسية للموقع. العناصر التي لها روابط فرعية تفتح قائمة تحتها. يُستخدم داخل Header، أو وحده في تطبيقات بلا رأس حكومي."
    demo="navbar-demo"
    demoMinHeight={300}
    imports={`import { Navbar, type NavItem } from '@meayar/react';`}
    usage={`<Navbar items={[
  { label: 'الصفحة الرئيسية', href: '/' },
  { label: 'عن الوزارة', items: [{ label: 'لمحة تاريخية', href: '/about' }] },
  { label: 'الخدمات', href: '/services', current: true },
]} />`}
    examples={[]}
    a11y={[
      'نمط «Disclosure navigation»: العنصر الأب زر بحالة مفتوح/مغلق، والروابط الفرعية روابط عادية. لا نستخدم role="menu" لأنه مخصص لأوامر التطبيقات وليس لروابط الموقع.',
      'Escape يغلق القائمة ويعيد التركيز إلى الزر، والنقر خارجها أو ترك التركيز لها يغلقها.',
      <>الصفحة الحالية لها <C>aria-current="page"</C>، والأب يظهر نشطاً إذا كانت الصفحة الحالية داخله.</>,
    ]}
    props={['Navbar']}
    tokens="Navbar/"
  />
);

export const LanguageSwitcherPage = () => (
  <ComponentDoc
    title="تبديل اللغة"
    en="Language Switcher"
    figma="Header · Footer"
    aria={{ name: 'Menu', url: RAC + 'Menu.html' }}
    description="زر يفتح قائمة اللغات المتاحة. كل لغة مكتوبة بلغتها ونصّها، فيجدها المستخدم حتى لو لم يفهم لغة الصفحة الحالية."
    demo="language-switcher-demo"
    demoMinHeight={260}
    imports={`import { LanguageSwitcher } from '@meayar/react';`}
    usage={`const [lang, setLang] = useState('ar');

<LanguageSwitcher value={lang} onChange={setLang} />`}
    examples={[]}
    a11y={[
      <>كل اسم لغة له <C>lang</C> خاص، فيلفظه قارئ الشاشة بلفظه الصحيح.</>,
      'اللغة الحالية معلَّمة بعلامة صح وتُعلَن كخيار محدد.',
      <>مع <C>iconOnly</C> يبقى اسم الزر «اللغة: العربية».</>,
    ]}
    props={['LanguageSwitcher']}
  />
);

export const HeaderPage = () => (
  <ComponentDoc
    title="رأس الموقع"
    en="Header"
    figma="Header · 8 variant"
    description="أعلى كل صفحة: الشعار والروابط الرئيسية والبحث والحساب واللغة. على الشاشات الضيقة تنتقل الروابط إلى قائمة جانبية."
    demo="header-demo"
    demoMinHeight={260}
    imports={`import { Header } from '@meayar/react';`}
    usage={`<OfficialBanner />
<Header
  logo={<img src="/logo.svg" alt="وزارة … — الصفحة الرئيسية" />}
  items={navItems}
  onSearch={openSearch}
  accountHref="/login"
  language={{ value: lang, onChange: setLang }}
/>
<main id="main">…</main>`}
    examples={[{ title: 'شعار في صف مستقل (Variant 2)', name: 'header-stacked', align: 'start' }]}
    a11y={[
      <>رابط «انتقل إلى المحتوى الرئيسي» يظهر عند أول Tab، ويذهب إلى <C>#main</C> (غيّره بـ <C>skipTo</C>).</>,
      'التبديل للجوال يعتمد على عرض الرأس نفسه (container query عند 1200px)، فيعمل أيضاً داخل التخطيطات الضيقة.',
      'زر القائمة يفتح درجاً جانبياً يحبس التركيز ويُغلق بـ Escape.',
      'أزرار البحث والحساب لها أسماء نصية، والشعار رابط باسم واضح.',
    ]}
    props={['Header']}
  />
);

export const FooterPage = () => (
  <ComponentDoc
    title="تذييل الموقع"
    en="Footer"
    figma="Footer · 16 variant"
    description="أسفل كل صفحة: هوية الجهة، مجموعات الروابط، أرقام التواصل، حسابات التواصل الاجتماعي، وحقوق النشر."
    demo="footer-demo"
    imports={`import { Footer } from '@meayar/react';`}
    usage={`<Footer
  logo={<img src="/logo.svg" alt="وزارة …" />}
  columns={[{ title: 'روابط مفيدة', links: [{ label: 'سياسة الخصوصية', href: '/privacy' }] }]}
  contact={{ phone: '+963 11 123 4567', tollFree: '800 123' }}
  social={[{ network: 'facebook', href: 'https://facebook.com/…' }]}
/>`}
    examples={[{ title: 'داكن مع تبديل اللغة (Variant 4)', name: 'footer-dark', align: 'start' }]}
    a11y={[
      <>عناوين الأعمدة <C>h2</C> (غيّرها بـ <C>headingLevel</C>)، والروابط داخل <C>nav</C> باسم «روابط الموقع».</>,
      <>أرقام الهاتف روابط <C>tel:</C> تبقى من اليسار لليمين.</>,
      'أيقونات التواصل لها أسماء (Facebook، X…).',
      'لون عناوين الأعمدة أغمق قليلاً من فيجما (Secondary-SY/700 بدل 600) ليصل التباين إلى 4.5:1.',
    ]}
    props={['Footer']}
  />
);

export const SideNavigationPage = () => (
  <ComponentDoc
    title="التنقل الجانبي"
    en="Side Navigation"
    figma="Side Navigation · 2 variant"
    description="قائمة عمودية للوحات التحكم وبوابات الخدمات، مقسّمة إلى أقسام لها عناوين، مع عدادات اختيارية."
    demo="side-navigation-demo"
    demoMinHeight={660}
    imports={`import { SideNavigation } from '@meayar/react';`}
    usage={`<SideNavigation
  aria-label="بوابة المواطن"
  currentId="requests"
  sections={[{ label: 'الرئيسية', items: [
    { id: 'requests', label: 'طلباتي', icon: RiFileList3Line, href: '/requests', badge: 34 },
  ]}]}
/>`}
    examples={[]}
    a11y={[
      'كل قسم قائمة يحمل اسم عنوانه («الرئيسية»، «الحساب»).',
      <>العنصر الحالي له <C>aria-current="page"</C>، والعناصر المعطلة تُعلَن معطلة.</>,
      <>مرّر <C>badgeLabel</C> لشرح العدد: «34 تحديثاً جديداً».</>,
      <>العناصر روابط مع <C>href</C>، وأزرار مع <C>onAction</C>.</>,
    ]}
    props={['SideNavigation']}
    tokens="Side Navigation/"
  />
);

export const PageFeedbackPage = () => (
  <ComponentDoc
    title="تقييم الصفحة"
    en="Page Feedback"
    figma="Page Feedback · 6 variant"
    description="«هل كانت هذه الصفحة مفيدة؟» في نهاية صفحات المحتوى والخدمات. «لا» يفتح نموذجاً قصيراً، ثم رسالة شكر."
    demo="page-feedback-demo"
    demoMinHeight={200}
    imports={`import { PageFeedback } from '@meayar/react';`}
    usage={`<PageFeedback
  reportHref="/report"
  onSubmit={(r) => api.post('/feedback', { page: location.pathname, ...r })}
/>`}
    examples={[{ title: 'أسباب مخصصة', name: 'page-feedback-form', align: 'start', minHeight: 420 }]}
    a11y={[
      'ينتقل التركيز مع كل خطوة: إلى عنوان النموذج عند «لا»، وإلى رسالة الشكر بعد الإرسال، فلا يضيع مستخدم لوحة المفاتيح.',
      '«إلغاء» يعيد السؤال ويرجع التركيز إلى زر «لا».',
      'عداد الأحرف بصيغ الجمع العربية الصحيحة، ويُعلَن فقط عند الاقتراب من الحد.',
      'تنبيه بعدم كتابة بيانات شخصية مرتبط بالحقل نفسه.',
    ]}
    props={['PageFeedback']}
    tokens="Page Feedback/"
  />
);

export const CookieConsentPage = () => (
  <ComponentDoc
    title="موافقة ملفات الارتباط"
    en="Cookie Consent"
    figma="Cookie Consent · 4 variant"
    description="يطلب الموافقة على ملفات الارتباط الاختيارية. «رفض الاختيارية» بنفس سهولة «قبول الكل» ووضوحه."
    demo="cookie-consent-demo"
    imports={`import { CookieConsent } from '@meayar/react';`}
    usage={`{!saved && (
  <CookieConsent
    settingsHref="/cookies"
    onChoice={(c) => { document.cookie = \`consent=\${c}; max-age=31536000; path=/\`; setSaved(true); }}
  />
)}`}
    examples={[{ title: 'بطاقة (Card)', name: 'cookie-consent-card' }]}
    a11y={[
      'منطقة لها اسم وليست نافذة حاجبة، فتبقى الصفحة قابلة للاستخدام.',
      'لا تحمّل أي ملفات اختيارية (تحليلات، إعلانات) قبل الاختيار.',
      'الحفظ مسؤولية التطبيق: خزّن الاختيار وتوقف عن عرض المكوّن.',
    ]}
    props={['CookieConsent']}
    tokens="Cookie Consent/"
  />
);

export const AccessibilityToolbarPage = () => (
  <ComponentDoc
    title="شريط إمكانية الوصول"
    en="Accessibility Toolbar"
    figma="Accessibility Toolbar · 4 variant"
    description="زر عائم يفتح خيارات حجم الخط والتباين والتدرج الرمادي والخط المقروء وإبراز الروابط. يتذكر اختيارات المستخدم."
    demo="accessibility-toolbar-demo"
    demoMinHeight={640}
    imports={`import { AccessibilityToolbar } from '@meayar/react';`}
    usage={`// مرة واحدة في التخطيط العام. يطبّق الإعدادات على الصفحة كلها ويحفظها.
<AccessibilityToolbar />`}
    examples={[]}
    a11y={[
      'كل خيار زر تبديل يُعلَن بحالته (مفعّل/غير مفعّل)، وحجم الخط مجموعة اختيار واحد.',
      'هذا الشريط إضافة وليس بديلاً: المكتبة نفسها مصممة لتعمل مع تكبير المتصفح وقارئات الشاشة.',
      <>يطبّق التأثيرات كسمات <C>data-a11y-*</C> وخصائص <C>zoom</C> و<C>filter</C>، ويُزيلها عند إغلاقه.</>,
      <>للتطبيق قبل تحميل React (منع الوميض): <C>applyA11ySettings(document.documentElement, saved)</C>.</>,
    ]}
    props={['AccessibilityToolbar']}
    tokens="Accessibility Toolbar/"
  />
);
