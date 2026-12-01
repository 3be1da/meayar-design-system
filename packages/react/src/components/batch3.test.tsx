import { screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { parseDate } from '@internationalized/date';
import { RiFileList3Line, RiTimeLine, RiListCheck2, RiLayoutGridLine } from '@remixicon/react';
import { renderWithProvider, axe } from '../test/utils';
import { DatePicker } from './DatePicker/DatePicker';
import { FileUpload, FileItem, formatBytes } from './FileUpload/FileUpload';
import { Slider } from './Slider/Slider';
import { Rating } from './Rating/Rating';
import { Drawer, DrawerTrigger } from './Drawer/Drawer';
import { ButtonGroup, ButtonGroupItem } from './ButtonGroup/ButtonGroup';
import { ServiceCard } from './ServiceCard/ServiceCard';
import { Document } from './Document/Document';
import { Stat } from './Stat/Stat';
import { OfficialBanner } from './OfficialBanner/OfficialBanner';
import { Button } from './Button/Button';

describe('DatePicker', () => {
  it('opens the calendar and selects a day', async () => {
    const onChange = vi.fn();
    renderWithProvider(<DatePicker label="تاريخ الميلاد" defaultValue={parseDate('2026-10-15')} onChange={onChange} />, { dir: 'rtl' });
    const group = screen.getByRole('group', { name: 'تاريخ الميلاد' });
    await userEvent.click(within(group).getByRole('button'));
    const grid = await screen.findByRole('grid');
    await userEvent.click(within(grid).getByText('20'));
    expect(onChange).toHaveBeenCalled();
    expect(onChange.mock.calls[0][0].toString()).toBe('2026-10-20');
  });
});

describe('FileUpload', () => {
  it('accepts valid files and rejects by size/type', async () => {
    const onFiles = vi.fn();
    const onReject = vi.fn();
    renderWithProvider(<FileUpload label="المرفقات" accept={['application/pdf']} maxSize={1000} allowsMultiple onFiles={onFiles} onReject={onReject} />, {
      dir: 'rtl',
    });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const ok = new File(['x'], 'a.pdf', { type: 'application/pdf' });
    const big = new File(['x'.repeat(2000)], 'b.pdf', { type: 'application/pdf' });
    const img = new File(['x'], 'c.png', { type: 'image/png' });
    fireEvent.change(input, { target: { files: [ok, big, img] } });
    expect(onFiles).toHaveBeenCalledWith([ok]);
    expect(onReject.mock.calls[0][0].map((r: { reason: string }) => r.reason)).toEqual(['size', 'type']);
  });

  it('file item exposes progress and named actions', async () => {
    const onRemove = vi.fn();
    renderWithProvider(<FileItem name="الهوية.pdf" size={2_400_000} status="uploading" progress={40} onRemove={onRemove} />, { dir: 'rtl' });
    expect(screen.getByRole('progressbar', { name: 'الهوية.pdf' })).toHaveAttribute('aria-valuenow', '40');
    await userEvent.click(screen.getByRole('button', { name: 'إزالة: الهوية.pdf' }));
    expect(onRemove).toHaveBeenCalled();
    expect(formatBytes(2_400_000)).toBe('2.3 MB');
  });
});

describe('Slider', () => {
  it('moves with the keyboard', async () => {
    const onChange = vi.fn();
    renderWithProvider(<Slider label="المبلغ" defaultValue={50} onChange={onChange} />);
    const thumb = screen.getByRole('slider');
    thumb.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith(51);
  });

  it('range slider has two named thumbs', () => {
    renderWithProvider(<Slider label="السعر" defaultValue={[20, 70]} thumbLabels={['أدنى', 'أعلى']} />, { dir: 'rtl' });
    const thumbs = screen.getAllByRole('slider');
    expect(thumbs).toHaveLength(2);
  });
});

describe('Rating', () => {
  it('interactive rating is a radio group', async () => {
    const onChange = vi.fn();
    renderWithProvider(<Rating aria-label="قيّم الخدمة" onChange={onChange} />, { dir: 'rtl' });
    const group = screen.getByRole('radiogroup', { name: 'قيّم الخدمة' });
    await userEvent.click(within(group).getByRole('radio', { name: '4 من 5' }));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('read-only rating announces the value', () => {
    renderWithProvider(<Rating isReadOnly value={4.5} showValue count={128} />, { dir: 'rtl' });
    expect(screen.getByRole('img', { name: 'التقييم 4.5 من 5' })).toHaveTextContent('4.5');
  });
});

describe('Drawer', () => {
  it('opens from a trigger with a labelled dialog', async () => {
    renderWithProvider(
      <DrawerTrigger>
        <Button>القائمة</Button>
        <Drawer title="القائمة الرئيسية">محتوى</Drawer>
      </DrawerTrigger>,
      { dir: 'rtl' },
    );
    await userEvent.click(screen.getByRole('button', { name: 'القائمة' }));
    expect(await screen.findByRole('dialog', { name: 'القائمة الرئيسية' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'إغلاق' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('ButtonGroup', () => {
  it('selects one option', async () => {
    renderWithProvider(
      <ButtonGroup aria-label="العرض" defaultSelectedKeys={['list']}>
        <ButtonGroupItem id="list" icon={RiListCheck2}>
          قائمة
        </ButtonGroupItem>
        <ButtonGroupItem id="grid" icon={RiLayoutGridLine}>
          شبكة
        </ButtonGroupItem>
      </ButtonGroup>,
    );
    const grid = screen.getByRole('radio', { name: 'شبكة' });
    await userEvent.click(grid);
    expect(grid).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'قائمة' })).toHaveAttribute('aria-checked', 'false');
  });
});

describe('Cards & display', () => {
  it('service card is one link named by its title', () => {
    renderWithProvider(
      <ServiceCard icon={RiFileList3Line} title="شهادة ميلاد" href="/birth" meta={[{ icon: RiTimeLine, label: 'نفس اليوم' }]} />,
      { dir: 'rtl' },
    );
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'شهادة ميلاد' })).toHaveAttribute('href', '/birth');
  });

  it('document link includes type and size in its name', () => {
    renderWithProvider(<Document title="اللائحة التنفيذية" type="pdf" size="2.4 MB" href="/f.pdf" />);
    expect(screen.getByRole('link', { name: 'اللائحة التنفيذية (PDF · 2.4 MB)' })).toHaveAttribute('download');
  });

  it('official banner expands', async () => {
    renderWithProvider(<OfficialBanner />, { dir: 'rtl' });
    const btn = screen.getByRole('button', { name: /كيف تتأكد/ });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('المواقع الآمنة تستخدم HTTPS')).toBeVisible();
  });

  it('batch 3 static components have no axe violations', async () => {
    const { container } = renderWithProvider(
      <>
        <OfficialBanner />
        <Stat label="الطلبات المكتملة" value="12,480" change={{ value: '12%', direction: 'up' }} />
        <Document title="نموذج" href="/f.pdf" />
        <ServiceCard icon={RiFileList3Line} title="خدمة" href="/s" />
        <Rating isReadOnly value={3} />
        <Slider label="قيمة" defaultValue={20} />
        <FileUpload label="ملف" onFiles={() => {}} />
        <DatePicker label="التاريخ" />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
