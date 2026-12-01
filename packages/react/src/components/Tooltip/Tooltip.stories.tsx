import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiQuestionLine } from '@remixicon/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    title: 'رقم الطلب',
    description: 'تجده في رسالة التأكيد التي وصلتك بعد إرسال الطلب.',
    children: <Button hierarchy="outlined" color="gray" iconOnly iconStart={RiQuestionLine} aria-label="مساعدة" />,
  },
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'تلميح قصير يظهر عند المرور أو التركيز بلوحة المفاتيح، ويُغلق بزر Escape. **Figma:** `Tooltip`. لا تضع داخله معلومات ضرورية لإكمال المهمة.' } },
  },
  decorators: [(Story) => <div style={{ padding: 120 }}><Story /></div>],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Opens immediately for review. */
export const Open: Story = { args: { defaultOpen: true } };

export const Placements: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 160 }}>
      <Tooltip {...args} placement="top" defaultOpen />
      <Tooltip {...args} placement="bottom" defaultOpen />
      <Tooltip {...args} placement="start" defaultOpen />
    </div>
  ),
};
