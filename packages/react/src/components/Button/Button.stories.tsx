import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiAddLine, RiArrowLeftLine, RiArrowRightLine, RiDownloadLine } from '@remixicon/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'إرسال الطلب', size: 'md', color: 'brand', hierarchy: 'primary' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xl', 'lg', 'md', 'sm', 'xs'] },
    color: { control: 'inline-radio', options: ['brand', 'gray'] },
    hierarchy: { control: 'inline-radio', options: ['primary', 'secondary', 'outlined', 'link'] },
    iconStart: { control: false },
    iconEnd: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'الأزرار تنفّذ إجراءً. استخدم زراً أساسياً (Primary) واحداً لكل منطقة، والزر الثانوي أو المحدّد للإجراءات البديلة، والرابط للإجراءات الأقل أهمية. **Figma:** `Button` — Size × Color × Hierarchy × State × Icon Only × RTL.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Hierarchies: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['brand', 'gray'] as const).map((color) => (
        <div key={color} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          {(['primary', 'secondary', 'outlined', 'link'] as const).map((h) => (
            <Button key={h} {...args} color={color} hierarchy={h}>
              {h === 'primary' ? 'أساسي' : h === 'secondary' ? 'ثانوي' : h === 'outlined' ? 'محدّد' : 'رابط'}
            </Button>
          ))}
          {(['primary', 'secondary', 'outlined', 'link'] as const).map((h) => (
            <Button key={h + 'd'} {...args} color={color} hierarchy={h} isDisabled>
              معطّل
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((s) => (
        <Button key={s} {...args} size={s} iconStart={RiAddLine}>
          {s.toUpperCase()}
        </Button>
      ))}
    </div>
  ),
};

/** Icons use logical start/end: `iconStart` sits on the right in Arabic. Directional `iconEnd` icons mirror in RTL. */
export const WithIcons: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button {...args} iconStart={RiDownloadLine}>تحميل الملف</Button>
      <Button {...args} hierarchy="outlined" iconEnd={RiArrowRightLine}>التالي</Button>
      <Button {...args} hierarchy="link" iconStart={RiArrowLeftLine} flipIconsInRtl>
        رجوع
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((s) => (
        <Button key={s} {...args} size={s} iconOnly iconStart={RiAddLine} aria-label="إضافة" />
      ))}
    </div>
  ),
};

export const Pending: Story = { args: { isPending: true } };
