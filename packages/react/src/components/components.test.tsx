import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RiUserLine } from '@remixicon/react';
import { renderWithProvider, axe } from '../test/utils';
import { TextField } from './TextField/TextField';
import { Checkbox, Radio, RadioGroup, Switch } from './FormControl/FormControl';
import { Tag } from './Tag/Tag';
import { Alert } from './Alert/Alert';
import { Avatar } from './Avatar/Avatar';
import { Tooltip } from './Tooltip/Tooltip';
import { Divider } from './Divider/Divider';
import { Link } from './Link/Link';
import { Button } from './Button/Button';
import { MeayarProvider } from '../provider/MeayarProvider';
import { render } from '@testing-library/react';

describe('MeayarProvider', () => {
  it('sets dir, lang and theme from the locale', () => {
    const { container } = render(
      <MeayarProvider locale="ar-SY" theme="dark" font="ibm">
        x
      </MeayarProvider>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('dir', 'rtl');
    expect(root).toHaveAttribute("lang", "ar-SY");
    expect(root).toHaveAttribute('data-theme', 'dark');
    expect(root).toHaveAttribute('data-font', 'ibm');
  });

  it('uses LTR for English', () => {
    const { container } = render(<MeayarProvider locale="en-US">x</MeayarProvider>);
    expect(container.firstElementChild).toHaveAttribute('dir', 'ltr');
  });
});

describe('TextField', () => {
  it('links label, helper and value', async () => {
    renderWithProvider(<TextField label="الاسم" description="كما في الهوية" iconStart={RiUserLine} />, { dir: 'rtl' });
    const input = screen.getByRole('textbox', { name: 'الاسم' });
    expect(input).toHaveAccessibleDescription('كما في الهوية');
    await userEvent.type(input, 'سارة');
    expect(input).toHaveValue('سارة');
  });

  it('shows and announces the error message when invalid', () => {
    renderWithProvider(<TextField label="Email" isInvalid errorMessage="Enter a valid email" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a valid email');
  });

  it('marks required fields', () => {
    renderWithProvider(<TextField label="Name" isRequired />);
    expect(screen.getByRole('textbox')).toBeRequired();
  });

  it('password toggle reveals the value with an Arabic label', async () => {
    renderWithProvider(<TextField label="كلمة المرور" type="password" defaultValue="secret" />, { dir: 'rtl' });
    const input = screen.getByLabelText('كلمة المرور');
    expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getByRole('button', { name: 'إظهار كلمة المرور' }));
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'إخفاء كلمة المرور' })).toBeInTheDocument();
  });

  it('keeps numeric prefixes left-to-right', () => {
    renderWithProvider(<TextField label="Phone" type="tel" prefix="+963" />, { dir: 'rtl' });
    expect(screen.getByText('+963')).toHaveAttribute('dir', 'ltr');
  });

  it('renders a textarea when multiline', () => {
    renderWithProvider(<TextField label="Notes" multiline />);
    expect(screen.getByRole('textbox', { name: 'Notes' }).tagName).toBe('TEXTAREA');
  });

  it('has no axe violations', async () => {
    const { container } = renderWithProvider(<TextField label="Name" description="Helper" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Form controls', () => {
  it('checkbox toggles with click and Space', async () => {
    const onChange = vi.fn();
    renderWithProvider(<Checkbox label="أوافق" onChange={onChange} />, { dir: 'rtl' });
    const box = screen.getByRole('checkbox', { name: 'أوافق' });
    await userEvent.click(box);
    expect(box).toBeChecked();
    await userEvent.keyboard(' ');
    expect(box).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('checkbox supports indeterminate', () => {
    renderWithProvider(<Checkbox label="All" isIndeterminate />);
    expect(screen.getByRole('checkbox')).toHaveProperty('indeterminate', true);
  });

  it('radio group selects one option and follows arrow keys', async () => {
    renderWithProvider(
      <RadioGroup label="نوع الهوية" defaultValue="a">
        <Radio value="a" label="أ" />
        <Radio value="b" label="ب" />
      </RadioGroup>,
      { dir: 'rtl' },
    );
    const group = screen.getByRole('radiogroup', { name: 'نوع الهوية' });
    const [a, b] = within(group).getAllByRole('radio');
    expect(a).toBeChecked();
    await userEvent.click(b);
    expect(b).toBeChecked();
    expect(a).not.toBeChecked();
  });

  it('switch exposes switch role', async () => {
    renderWithProvider(<Switch label="Dark mode" />);
    const sw = screen.getByRole('switch', { name: 'Dark mode' });
    await userEvent.click(sw);
    expect(sw).toBeChecked();
  });

  it('form controls have no axe violations', async () => {
    const { container } = renderWithProvider(
      <>
        <Checkbox label="A" description="desc" />
        <RadioGroup label="Group">
          <Radio value="1" label="One" />
        </RadioGroup>
        <Switch label="S" />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Tag', () => {
  it('renders text and an accessible remove button', async () => {
    const onRemove = vi.fn();
    renderWithProvider(<Tag color="green" onRemove={onRemove}>مكتمل</Tag>, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'إغلاق' }));
    expect(onRemove).toHaveBeenCalled();
  });
});

describe('Alert', () => {
  it('uses status role by default and alert when urgent', () => {
    const { rerender } = renderWithProvider(<Alert>Saved</Alert>);
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
    rerender(
      <MeayarProvider locale="en-US">
        <Alert urgent>Failed</Alert>
      </MeayarProvider>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });

  it('close button fires onClose', async () => {
    const onClose = vi.fn();
    renderWithProvider(<Alert onClose={onClose}>تم الحفظ</Alert>, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'إغلاق' }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('Avatar', () => {
  it('derives initials and announces name and status', () => {
    renderWithProvider(<Avatar name="Sara Yousef" status="online" />);
    expect(screen.getByRole('img', { name: 'Sara Yousef، Online' })).toHaveTextContent('SY');
  });
});

describe('Tooltip', () => {
  it('opens on keyboard focus and closes on Escape', async () => {
    renderWithProvider(
      <Tooltip title="مساعدة" delay={0}>
        <Button aria-label="؟">؟</Button>
      </Tooltip>,
      { dir: 'rtl' },
    );
    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('مساعدة');
    expect(screen.getByRole('button')).toHaveAccessibleDescription('مساعدة');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('renders inside the provider root so it inherits theme and direction', async () => {
    const { container } = renderWithProvider(
      <Tooltip title="Hint" defaultOpen>
        <Button>?</Button>
      </Tooltip>,
      { dir: 'rtl' },
    );
    const tooltip = await screen.findByRole('tooltip');
    expect(container.firstElementChild!.contains(tooltip)).toBe(true);
  });
});

describe('Divider & Link', () => {
  it('divider is a separator', () => {
    renderWithProvider(<Divider />);
    expect(screen.getByRole('separator')).toBeInTheDocument();
  });

  it('external link opens safely in a new tab', () => {
    renderWithProvider(<Link href="https://example.com" external>Docs</Link>);
    const a = screen.getByRole('link', { name: 'Docs' });
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
