import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiInformationLine } from '@remixicon/react';
import { Alert } from './Alert';
import { Button } from '../Button/Button';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    icon: RiInformationLine,
    children: 'تم تحديث سياسة الخصوصية. يرجى مراجعة التغييرات قبل المتابعة.',
    onClose: () => {},
  },
  parameters: {
    docs: { description: { component: 'شريط رسالة على مستوى الصفحة. **Figma:** `Alert`. استخدم `urgent` فقط للرسائل التي تتطلب انتباهاً فورياً لأنها تقاطع قارئ الشاشة.' } },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inverse: Story = {
  args: {
    actions: (
      <>
        <Button size="sm">مراجعة</Button>
        <Button size="sm" hierarchy="secondary">لاحقاً</Button>
      </>
    ),
  },
};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert {...args} variant="inverse" />
      <Alert {...args} variant="brand" />
      <Alert {...args} variant="subtle" />
      <Alert {...args} variant="neutral" />
    </div>
  ),
};
