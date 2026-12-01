import { screen, within, act, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RiDashboardLine, RiFileList3Line, RiNotification3Line } from '@remixicon/react';
import { renderWithProvider, axe } from '../test/utils';
import { Badge } from './Badge/Badge';
import { Popover, PopoverTrigger } from './Popover/Popover';
import { Navbar } from './Navbar/Navbar';
import { LanguageSwitcher } from './LanguageSwitcher/LanguageSwitcher';
import { Header } from './Header/Header';
import { Footer } from './Footer/Footer';
import { SideNavigation } from './SideNavigation/SideNavigation';
import { PageFeedback } from './PageFeedback/PageFeedback';
import { CookieConsent } from './CookieConsent/CookieConsent';
import { AccessibilityToolbar } from './AccessibilityToolbar/AccessibilityToolbar';
import { Button } from './Button/Button';

const NAV = [
  { label: 'الرئيسية', href: '/', current: true },
  { label: 'عن الوزارة', items: [{ label: 'لمحة تاريخية', href: '/about' }, { label: 'كلمة الوزير', href: '/minister' }] },
  { label: 'اتصل بنا', href: '/contact' },
];

describe('Badge', () => {
  it('caps the count, hides zero, and reads the label', () => {
    const { rerender } = renderWithProvider(<Badge count={120} label="120 إشعاراً" />, { dir: 'rtl' });
    expect(screen.getByText('99+')).toBeInTheDocument();
    expect(screen.getByText('120 إشعاراً')).toBeInTheDocument();
    rerender(<Badge count={0} />);
    expect(screen.queryByText('0')).toBeNull();
  });
});

describe('Popover', () => {
  it('opens on press, moves focus in, closes with Escape', async () => {
    renderWithProvider(
      <PopoverTrigger>
        <Button>تفاصيل</Button>
        <Popover title="رسوم الخدمة">
          <p>25,000 ل.س</p>
        </Popover>
      </PopoverTrigger>,
      { dir: 'rtl' },
    );
    await userEvent.click(screen.getByRole('button', { name: 'تفاصيل' }));
    const dialog = await screen.findByRole('dialog', { name: 'رسوم الخدمة' });
    expect(dialog).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(screen.getByRole('button', { name: 'تفاصيل' })).toHaveFocus());
  });
});

describe('Navbar', () => {
  it('marks the current page and toggles sub-links as a disclosure', async () => {
    renderWithProvider(<Navbar items={NAV} />, { dir: 'rtl' });
    expect(screen.getByRole('link', { name: 'الرئيسية' })).toHaveAttribute('aria-current', 'page');
    const btn = screen.getByRole('button', { name: 'عن الوزارة' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'كلمة الوزير' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    expect(btn).toHaveFocus();
  });
  it('has no axe violations', async () => {
    const { container } = renderWithProvider(<Navbar items={NAV} />, { dir: 'rtl' });
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('LanguageSwitcher', () => {
  it('lists languages in their own language and reports the choice', async () => {
    const onChange = vi.fn();
    renderWithProvider(<LanguageSwitcher value="ar" onChange={onChange} />, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: /العربية/ }));
    const en = await screen.findByRole('menuitemradio', { name: 'English' });
    expect(en.querySelector('[lang="en"]')).not.toBeNull();
    await userEvent.click(en);
    expect(onChange).toHaveBeenCalledWith('en');
  });
});

describe('Header', () => {
  it('renders a banner landmark, skip link and named actions', async () => {
    const onSearch = vi.fn();
    renderWithProvider(<Header logo={<span>الوزارة</span>} logoLabel="الصفحة الرئيسية" items={NAV} onSearch={onSearch} accountHref="/login" />, {
      dir: 'rtl',
    });
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'انتقل إلى المحتوى الرئيسي' })).toHaveAttribute('href', '#main');
    await userEvent.click(screen.getByRole('button', { name: 'بحث' }));
    expect(onSearch).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'الحساب' })).toHaveAttribute('href', '/login');
  });
  it('opens the mobile menu drawer with the same links', async () => {
    renderWithProvider(<Header logo={<span>الوزارة</span>} items={NAV} />, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'القائمة' }));
    const dialog = await screen.findByRole('dialog', { name: 'القائمة' });
    expect(within(dialog).getByRole('link', { name: 'اتصل بنا' })).toBeInTheDocument();
  });
});

describe('Footer', () => {
  it('renders contentinfo, column headings, tel links and named social links', async () => {
    const { container } = renderWithProvider(
      <Footer
        logo={<span>الوزارة</span>}
        columns={[{ title: 'روابط مفيدة', links: [{ label: 'سياسة الخصوصية', href: '/privacy' }] }]}
        contact={{ phone: '+963 11 123 4567' }}
        social={[{ network: 'facebook', href: 'https://facebook.com' }]}
      />,
      { dir: 'rtl' },
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'روابط مفيدة' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '+963 11 123 4567' })).toHaveAttribute('href', 'tel:+963111234567');
    expect(screen.getByRole('link', { name: 'Facebook' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SideNavigation', () => {
  it('labels sections, marks current and disabled items', async () => {
    const onAction = vi.fn();
    const { container } = renderWithProvider(
      <SideNavigation
        aria-label="لوحة التحكم"
        currentId="home"
        onAction={onAction}
        sections={[
          {
            label: 'الرئيسية',
            items: [
              { id: 'home', label: 'لوحة التحكم', icon: RiDashboardLine },
              { id: 'req', label: 'طلباتي', icon: RiFileList3Line, badge: 34, badgeLabel: '34 طلباً جديداً' },
              { id: 'notif', label: 'الإشعارات', icon: RiNotification3Line, isDisabled: true },
            ],
          },
        ]}
      />,
      { dir: 'rtl' },
    );
    expect(screen.getByRole('navigation', { name: 'لوحة التحكم' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'الرئيسية' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'لوحة التحكم' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: /طلباتي/ }));
    expect(onAction).toHaveBeenCalledWith('req');
    expect(screen.getByRole('button', { name: 'الإشعارات' })).toBeDisabled();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('PageFeedback', () => {
  it('Yes → thanks, with focus on the message', async () => {
    const onSubmit = vi.fn();
    renderWithProvider(<PageFeedback onSubmit={onSubmit} />, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'نعم' }));
    expect(onSubmit).toHaveBeenCalledWith({ helpful: true, reasons: [], comment: '' });
    expect(await screen.findByText(/شكراً لملاحظاتك/)).toHaveFocus();
  });
  it('No → form → submit sends reasons and comment; Cancel returns', async () => {
    const onSubmit = vi.fn();
    renderWithProvider(<PageFeedback onSubmit={onSubmit} />, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'لا' }));
    await userEvent.click(screen.getByRole('checkbox', { name: 'المعلومات قديمة' }));
    await userEvent.type(screen.getByRole('textbox', { name: 'ملاحظات إضافية' }), 'الرسوم تغيّرت');
    expect(screen.getByText('487 حرفاً')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'إرسال' }));
    expect(onSubmit).toHaveBeenCalledWith({ helpful: false, reasons: ['outdated'], comment: 'الرسوم تغيّرت' });
  });
  it('has no axe violations in the form state', async () => {
    const { container } = renderWithProvider(<PageFeedback defaultState="form" reportHref="/report" />, { dir: 'rtl' });
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('CookieConsent', () => {
  it('reports the choice and hides', async () => {
    const onChoice = vi.fn();
    renderWithProvider(<CookieConsent onChoice={onChoice} position="static" />, { dir: 'rtl' });
    expect(screen.getByRole('region', { name: 'نستخدم ملفات تعريف الارتباط' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'رفض الاختيارية' }));
    expect(onChoice).toHaveBeenCalledWith('essential');
    expect(screen.queryByRole('region')).toBeNull();
  });
});

describe('AccessibilityToolbar', () => {
  it('applies and resets settings on the target', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    renderWithProvider(<AccessibilityToolbar target={() => target} storageKey={null} position="static" />, { dir: 'rtl' });
    await userEvent.click(screen.getByRole('button', { name: 'خيارات إمكانية الوصول' }));
    await screen.findByRole('dialog', { name: 'إمكانية الوصول' });
    await userEvent.click(screen.getByRole('radio', { name: 'تكبير الخط' }));
    await userEvent.click(screen.getByRole('button', { name: 'إبراز الروابط' }));
    expect(screen.getByRole('button', { name: 'إبراز الروابط' })).toHaveAttribute('aria-pressed', 'true');
    expect(target).toHaveAttribute('data-a11y-text', 'lg');
    expect(target.hasAttribute('data-a11y-links')).toBe(true);
    await act(async () => {
      await userEvent.click(screen.getByRole('button', { name: 'إعادة الضبط' }));
    });
    expect(target.hasAttribute('data-a11y-text')).toBe(false);
    expect(target.hasAttribute('data-a11y-links')).toBe(false);
  });
});
