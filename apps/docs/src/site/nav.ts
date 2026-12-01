export interface NavItem {
  slug: string;
  title: string;
  /** English name, shown in search and next to component titles. */
  en: string;
  badge?: 'جديد' | 'توكنز' | 'قريباً';
}
export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV: NavGroup[] = [
  {
    title: 'البداية',
    items: [
      { slug: 'introduction', title: 'مقدمة', en: 'Introduction' },
      { slug: 'installation', title: 'التثبيت', en: 'Installation' },
      { slug: 'usage', title: 'الاستخدام و MeayarProvider', en: 'Usage' },
      { slug: 'rtl', title: 'العربية والاتجاه', en: 'RTL' },
      { slug: 'theming', title: 'الوضع الداكن والخطوط', en: 'Theming' },
      { slug: 'figma', title: 'المزامنة مع فيجما', en: 'Figma sync' },
    ],
  },
  {
    title: 'الأسس',
    items: [
      { slug: 'colors', title: 'الألوان', en: 'Colors' },
      { slug: 'typography', title: 'الخطوط', en: 'Typography' },
      { slug: 'spacing', title: 'المسافات والزوايا', en: 'Spacing & Radius' },
      { slug: 'shadows', title: 'الظلال', en: 'Shadows' },
      { slug: 'icons', title: 'الأيقونات', en: 'Icons' },
    ],
  },
  {
    title: 'المكونات',
    items: [
      { slug: 'alert', title: 'تنبيه', en: 'Alert' },
      { slug: 'avatar', title: 'صورة المستخدم', en: 'Avatar' },
      { slug: 'button', title: 'زر', en: 'Button' },
      { slug: 'checkbox', title: 'مربع اختيار', en: 'Checkbox' },
      { slug: 'divider', title: 'فاصل', en: 'Divider' },
      { slug: 'link', title: 'رابط', en: 'Link', badge: 'توكنز' },
      { slug: 'radio-group', title: 'أزرار اختيار', en: 'Radio Group' },
      { slug: 'spinner', title: 'مؤشر تحميل', en: 'Spinner' },
      { slug: 'switch', title: 'مفتاح تبديل', en: 'Switch' },
      { slug: 'tag', title: 'وسم', en: 'Tag' },
      { slug: 'text-field', title: 'حقل نصي', en: 'Text Field' },
      { slug: 'accordion', title: 'أكورديون', en: 'Accordion', },
      { slug: 'breadcrumb', title: 'مسار التنقل', en: 'Breadcrumb', },
      { slug: 'card', title: 'بطاقة', en: 'Card', },
      { slug: 'dropdown-menu', title: 'قائمة منسدلة', en: 'Dropdown Menu', },
      { slug: 'empty-state', title: 'حالة فارغة', en: 'Empty State', },
      { slug: 'modal', title: 'نافذة منبثقة', en: 'Modal', },
      { slug: 'otp-input', title: 'رمز التحقق', en: 'OTP Input', },
      { slug: 'pagination', title: 'ترقيم الصفحات', en: 'Pagination', },
      { slug: 'progress', title: 'شريط التقدم', en: 'Progress', },
      { slug: 'select', title: 'قائمة اختيار', en: 'Select', },
      { slug: 'skeleton', title: 'هيكل التحميل', en: 'Skeleton', },
      { slug: 'stepper', title: 'خطوات', en: 'Stepper', },
      { slug: 'table', title: 'جدول', en: 'Table', },
      { slug: 'tabs', title: 'تبويبات', en: 'Tabs', },
      { slug: 'toast', title: 'إشعار مؤقت', en: 'Toast', },
      { slug: 'button-group', title: 'مجموعة أزرار', en: 'Button Group' },
      { slug: 'date-picker', title: 'منتقي التاريخ', en: 'Date Picker' },
      { slug: 'document', title: 'مستند', en: 'Document' },
      { slug: 'drawer', title: 'درج جانبي', en: 'Drawer' },
      { slug: 'file-upload', title: 'رفع الملفات', en: 'File Upload' },
      { slug: 'official-banner', title: 'شريط الجهة الرسمية', en: 'Official Banner' },
      { slug: 'rating', title: 'التقييم', en: 'Rating' },
      { slug: 'service-card', title: 'بطاقة خدمة', en: 'Service Card' },
      { slug: 'slider', title: 'منزلق', en: 'Slider' },
      { slug: 'stat', title: 'إحصائية', en: 'Stat' },
      { slug: 'accessibility-toolbar', title: 'شريط إمكانية الوصول', en: 'Accessibility Toolbar', badge: 'جديد' },
      { slug: 'badge', title: 'شارة', en: 'Badge', badge: 'جديد' },
      { slug: 'cookie-consent', title: 'موافقة ملفات الارتباط', en: 'Cookie Consent', badge: 'جديد' },
      { slug: 'footer', title: 'تذييل الموقع', en: 'Footer', badge: 'جديد' },
      { slug: 'header', title: 'رأس الموقع', en: 'Header', badge: 'جديد' },
      { slug: 'language-switcher', title: 'تبديل اللغة', en: 'Language Switcher', badge: 'جديد' },
      { slug: 'navbar', title: 'شريط التنقل', en: 'Navbar', badge: 'جديد' },
      { slug: 'page-feedback', title: 'تقييم الصفحة', en: 'Page Feedback', badge: 'جديد' },
      { slug: 'popover', title: 'نافذة عائمة', en: 'Popover', badge: 'جديد' },
      { slug: 'side-navigation', title: 'التنقل الجانبي', en: 'Side Navigation', badge: 'جديد' },
      { slug: 'tooltip', title: 'تلميح', en: 'Tooltip' },
    ],
  },
];

import { UPCOMING } from '../pages/upcoming';
const comps = NAV.find((g) => g.title === 'المكونات')!;
comps.items = [...comps.items, ...UPCOMING.map((u) => ({ slug: u.slug, title: u.title, en: u.en, badge: 'قريباً' as const }))].sort((a, b) =>
  a.en.localeCompare(b.en),
);

export const ALL: NavItem[] = NAV.flatMap((g) => g.items);
export const find = (slug: string) => ALL.find((i) => i.slug === slug);
export const groupOf = (slug: string) => NAV.find((g) => g.items.some((i) => i.slug === slug));
