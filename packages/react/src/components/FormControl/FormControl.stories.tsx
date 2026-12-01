import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, CheckboxGroup, Radio, RadioGroup, Switch } from './FormControl';

const meta = {
  title: 'Components/Form Control',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'مربع اختيار، وزر اختيار واحد، ومفتاح تشغيل. **Figma:** `Form Control` و`Form Control / Control Only`. استخدم المفتاح (Switch) للإعدادات التي تُطبَّق فوراً، ومربع الاختيار للخيارات التي تُرسل مع النموذج.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checkboxes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <Checkbox label="أوافق على الشروط والأحكام" description="يجب الموافقة لإكمال الطلب." defaultSelected />
      <Checkbox label="إشعارات البريد" />
      <Checkbox label="تحديد الكل" isIndeterminate />
      <Checkbox label="خيار غير متاح" isDisabled />
      <Checkbox size="md" aria-label="حجم كبير" defaultSelected />
      <CheckboxGroup label="طرق التواصل المفضّلة" defaultValue={['sms']} orientation="horizontal">
        <Checkbox value="sms" label="رسالة نصية" />
        <Checkbox value="email" label="بريد إلكتروني" />
        <Checkbox value="call" label="اتصال" />
      </CheckboxGroup>
    </div>
  ),
};

export const Radios: Story = {
  render: () => (
    <RadioGroup label="نوع الهوية" defaultValue="national">
      <Radio value="national" label="هوية وطنية" description="للمواطنين." />
      <Radio value="iqama" label="إقامة" description="للمقيمين." />
      <Radio value="passport" label="جواز سفر" isDisabled />
    </RadioGroup>
  ),
};

export const Switches: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Switch label="الوضع الداكن" description="يغيّر ألوان الواجهة فوراً." />
      <Switch label="المصادقة الثنائية" defaultSelected />
      <Switch label="غير متاح" isDisabled />
    </div>
  ),
};
