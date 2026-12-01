import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiCheckboxCircleLine } from '@remixicon/react';
import { Tag } from './Tag';

const colors = ['gray', 'primary', 'green', 'red', 'yellow', 'gold', 'blue'] as const;
const names = { gray: 'مسودة', primary: 'جديد', green: 'مكتمل', red: 'مرفوض', yellow: 'قيد المراجعة', gold: 'مميّز', blue: 'معلومة' };

const meta = {
  title: 'Components/Tag',
  component: Tag,
  args: { children: 'مكتمل', color: 'green', hierarchy: 'secondary', size: 'md' },
  argTypes: {
    color: { control: 'select', options: colors },
    hierarchy: { control: 'inline-radio', options: ['filled', 'secondary', 'outlined'] },
    size: { control: 'inline-radio', options: ['lg', 'md', 'sm'] },
  },
  parameters: {
    docs: { description: { component: 'وسم قصير لحالة أو تصنيف. **Figma:** `Tag` — Hierarchy × Color × Size. لا تعتمد على اللون وحده لنقل المعنى: اكتب الحالة نصاً.' } },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllColors: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['filled', 'secondary', 'outlined'] as const).map((h) => (
        <div key={h} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {colors.map((c) => (
            <Tag key={c} {...args} hierarchy={h} color={c}>
              {names[c]}
            </Tag>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const SizesAndIcons: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Tag {...args} size="lg" iconStart={RiCheckboxCircleLine}>كبير</Tag>
      <Tag {...args} size="md" iconStart={RiCheckboxCircleLine}>متوسط</Tag>
      <Tag {...args} size="sm" iconStart={RiCheckboxCircleLine}>صغير</Tag>
      <Tag {...args} color="primary" onRemove={() => {}}>قابل للإزالة</Tag>
    </div>
  ),
};
