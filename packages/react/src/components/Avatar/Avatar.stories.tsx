import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'huge', 'xhuge'] as const;

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Sara Yousef', size: 'md', status: 'online' },
  argTypes: { size: { control: 'select', options: sizes }, status: { control: 'inline-radio', options: ['none', 'online', 'offline'] } },
  parameters: {
    docs: { description: { component: 'صورة المستخدم أو أحرفه الأولى أو أيقونة بديلة. **Figma:** `Avatar` — Content Type × Size × Status. إذا فشل تحميل الصورة تظهر الأحرف الأولى تلقائياً.' } },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {sizes.map((s) => (
        <Avatar key={s} {...args} size={s} />
      ))}
    </div>
  ),
};

export const ContentTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar size="xl" name="سارة يوسف" initials="سي" status="online" />
      <Avatar size="xl" name="Sara Yousef" status="offline" />
      <Avatar size="xl" />
      <Avatar size="xl" name="صورة غير متاحة" src="/missing.jpg" shape="circle" />
    </div>
  ),
};
