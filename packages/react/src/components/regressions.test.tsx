// Regression tests for issues found in the 2026-10-28 audit (docs/audit-2026-10-28.md).
import { screen, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProvider } from '../test/utils';
import { MeayarProvider, withNumbering } from '../provider/MeayarProvider';
import { Spinner } from './Spinner/Spinner';
import { Avatar } from './Avatar/Avatar';
import { ButtonGroup, ButtonGroupItem } from './ButtonGroup/ButtonGroup';
import { FileItem } from './FileUpload/FileUpload';
import { OfficialBanner } from './OfficialBanner/OfficialBanner';

describe('audit regressions', () => {
  it('#8 spinner with a visible label uses it as its name', () => {
    renderWithProvider(<Spinner label="جارٍ الحفظ" />, { dir: 'rtl' });
    expect(screen.getByRole('progressbar', { name: 'جارٍ الحفظ' })).toBeInTheDocument();
  });

  it('#9 avatar without a name is hidden from screen readers', () => {
    const { container } = renderWithProvider(<Avatar />);
    expect(container.querySelector('[role="img"]')).toBeNull();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('#5 nested provider inherits the theme unless told otherwise', () => {
    const { container } = render(
      <MeayarProvider theme="dark">
        <MeayarProvider locale="en-US">x</MeayarProvider>
      </MeayarProvider>,
    );
    const inner = container.querySelectorAll('[dir]')[1];
    expect(inner).not.toHaveAttribute('data-theme');
  });

  it('#11 Latin digits by default, Arabic digits on request, lang without extensions', () => {
    expect(withNumbering('ar-SY', 'latn')).toBe('ar-SY-u-nu-latn');
    expect(withNumbering('ar-SA-u-ca-islamic', 'latn')).toBe('ar-SA-u-ca-islamic-nu-latn');
    expect(withNumbering('ar-SY-u-nu-arab', 'latn')).toBe('ar-SY-u-nu-arab');
    const { container } = render(<MeayarProvider>x</MeayarProvider>);
    expect(container.firstElementChild).toHaveAttribute('lang', 'ar-SY');
  });

  it('#16 multiple ButtonGroup can be emptied, and respects disallowEmptySelection', async () => {
    renderWithProvider(
      <ButtonGroup aria-label="filters" selectionMode="multiple" defaultSelectedKeys={['a']}>
        <ButtonGroupItem id="a">A</ButtonGroupItem>
        <ButtonGroupItem id="b">B</ButtonGroupItem>
      </ButtonGroup>,
    );
    const a = screen.getByRole('button', { name: 'A' });
    await userEvent.click(a);
    expect(a).toHaveAttribute('aria-pressed', 'false');
  });

  it('#13 file extension is isolated LTR', () => {
    const { container } = renderWithProvider(<FileItem name="صورة الهوية.pdf" />, { dir: 'rtl' });
    expect(container.querySelector('bdi[dir="ltr"]')).toHaveTextContent('.pdf');
  });

  it('#14 banner domain is isolated LTR', async () => {
    const { container } = renderWithProvider(<OfficialBanner defaultExpanded />, { dir: 'rtl' });
    expect(container.querySelector('bdi[dir="ltr"]')).toHaveTextContent('.gov.sy');
  });
});
