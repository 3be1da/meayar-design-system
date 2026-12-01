import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RiAddLine } from '@remixicon/react';
import { renderWithProvider, axe } from '../../test/utils';
import { Button } from './Button';

describe('Button', () => {
  it('calls onPress on click and keyboard', async () => {
    const onPress = vi.fn();
    renderWithProvider(<Button onPress={onPress}>إرسال</Button>, { dir: 'rtl' });
    const btn = screen.getByRole('button', { name: 'إرسال' });
    await userEvent.click(btn);
    btn.focus();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('does not fire when disabled', async () => {
    const onPress = vi.fn();
    renderWithProvider(<Button isDisabled onPress={onPress}>Save</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('exposes Figma variant props as data attributes', () => {
    renderWithProvider(<Button size="lg" color="gray" hierarchy="outlined">Save</Button>);
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('data-size', 'lg');
    expect(btn).toHaveAttribute('data-color', 'gray');
    expect(btn).toHaveAttribute('data-hierarchy', 'outlined');
  });

  it('icon-only button keeps its accessible name and hides the label', () => {
    renderWithProvider(<Button iconOnly iconStart={RiAddLine} aria-label="إضافة" />, { dir: 'rtl' });
    expect(screen.getByRole('button', { name: 'إضافة' })).toHaveAttribute('data-icon-only');
  });

  it('pending state shows an Arabic loading label and blocks presses', async () => {
    const onPress = vi.fn();
    renderWithProvider(<Button isPending onPress={onPress}>حفظ</Button>, { dir: 'rtl' });
    expect(screen.getByRole('progressbar', { name: 'جارٍ التحميل' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('has no axe violations', async () => {
    const { container } = renderWithProvider(<Button>Save</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('renders a link with the same styles when href is set', () => {
    renderWithProvider(
      <Button href="/services" size="lg" hierarchy="outlined" target="_blank" rel="noreferrer">
        الخدمات
      </Button>,
      { dir: 'rtl' },
    );
    const link = screen.getByRole('link', { name: 'الخدمات' });
    expect(link).toHaveAttribute('href', '/services');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
    expect(link).toHaveAttribute('data-size', 'lg');
    expect(link).toHaveAttribute('data-hierarchy', 'outlined');
    expect(link.className).toMatch(/button/);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('link button fires onPress and respects isDisabled', async () => {
    const onPress = vi.fn();
    const { unmount } = renderWithProvider(
      <Button href="#a" onPress={onPress}>
        اذهب
      </Button>,
    );
    await userEvent.click(screen.getByRole('link', { name: 'اذهب' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    unmount();

    renderWithProvider(
      <Button href="#a" isDisabled>
        اذهب
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'اذهب' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
  });
});
