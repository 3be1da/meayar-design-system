import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiSearchLine, RiUserLine, RiMailLine, RiLinkM } from '@remixicon/react';
import { TextField } from './TextField';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  args: {
    label: 'الاسم الكامل',
    placeholder: 'اكتب اسمك كما في الهوية',
    description: 'سيظهر الاسم في الشهادة.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'حقل إدخال نصي مع عنوان ونص مساعد ورسالة خطأ. **Figma:** `Input` — الأنواع Name, Search, Password, Phone, Money, Copy, Link, Textarea. الرسائل تُقرأ تلقائياً لقارئ الشاشة عبر `aria-describedby`.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 375 }}><Story /></div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { iconStart: RiUserLine } };

export const Required: Story = { args: { isRequired: true, iconStart: RiUserLine } };

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'الاسم مطلوب ويجب أن يكون باللغة العربية.', defaultValue: 'x' },
};

export const Disabled: Story = { args: { isDisabled: true, defaultValue: 'سارة محمد' } };

export const Types: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <TextField label="بحث" placeholder="ابحث عن خدمة" iconStart={RiSearchLine} type="search" />
      <TextField label="البريد الإلكتروني" placeholder="name@example.sa" iconStart={RiMailLine} type="email" />
      <TextField label="كلمة المرور" type="password" defaultValue="Secret123" description="8 أحرف على الأقل." />
      <TextField label="رقم الموبايل" type="tel" prefix="+963" placeholder="9XX XXX XXX" />
      <TextField label="المبلغ" inputMode="decimal" suffix="ر.س" placeholder="0.00" />
      <TextField label="رابط المشاركة" type="url" iconStart={RiLinkM} defaultValue="https://meayar.sa/s/8fK2" copyable isReadOnly />
      <TextField label="تفاصيل الطلب" multiline placeholder="اكتب التفاصيل هنا…" description="حتى 500 حرف." />
    </div>
  ),
};
