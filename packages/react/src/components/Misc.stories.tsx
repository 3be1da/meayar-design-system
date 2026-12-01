import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner/Spinner';
import { Divider } from './Divider/Divider';
import { Link } from './Link/Link';

const meta = {
  title: 'Components/Spinner, Divider, Link',
  parameters: {
    docs: {
      description: {
        component:
          '**Spinner** (Figma: `Spinner`) لمؤشر التحميل. **Divider** (Figma: `Divider`) لفصل المحتوى. **Link** رابط نصي بألوان توكنز `Link/*` — المكوّن نفسه غير موجود في ملف فيجما بعد.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spinners: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="md" label="جارٍ تحميل البيانات…" />
      <div style={{ background: 'var(--color-background-brand)', padding: 16, borderRadius: 8 }}>
        <Spinner size="md" color="inverse" label="جارٍ الحفظ" />
      </div>
    </div>
  ),
};

export const Dividers: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 400 }}>
      <Divider />
      <Divider type="label">أو</Divider>
      <Divider type="labelStart">المعلومات الشخصية</Divider>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', height: 24 }}>
        <span>الرئيسية</span>
        <Divider type="vertical" />
        <span>الخدمات</span>
      </div>
    </div>
  ),
};

export const Links: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <Link href="#">اقرأ سياسة الخصوصية</Link>
      <Link href="#" size="sm">رابط صغير</Link>
      <Link href="https://www.my.gov.sa" external>
        المنصة الوطنية الموحّدة
      </Link>
      <Link isDisabled>رابط غير متاح</Link>
    </div>
  ),
};
