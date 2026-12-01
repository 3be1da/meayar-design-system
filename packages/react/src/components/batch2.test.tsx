import { screen, within, act, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { RiMoreLine, RiDeleteBinLine } from '@remixicon/react';
import { renderWithProvider, axe } from '../test/utils';
import { Select, SelectItem } from './Select/Select';
import { Tabs, TabList, Tab, TabPanel } from './Tabs/Tabs';
import { Modal, ModalTrigger } from './Modal/Modal';
import { Accordion, AccordionItem } from './Accordion/Accordion';
import { Breadcrumbs } from './Breadcrumbs/Breadcrumbs';
import { Pagination, pageRange } from './Pagination/Pagination';
import { Progress } from './Progress/Progress';
import { Skeleton } from './Skeleton/Skeleton';
import { Toaster, toast } from './Toast/Toast';
import { OTPInput } from './OTPInput/OTPInput';
import { DropdownMenu, MenuItem } from './DropdownMenu/DropdownMenu';
import { Stepper } from './Stepper/Stepper';
import { EmptyState } from './EmptyState/EmptyState';
import { Card } from './Card/Card';
import { Table, TableHeader, Column, TableBody, Row, Cell } from './Table/Table';
import { Button } from './Button/Button';

describe('Select', () => {
  it('opens, picks an option and reports the key', async () => {
    const onChange = vi.fn();
    renderWithProvider(
      <Select label="المدينة" onSelectionChange={onChange}>
        <SelectItem id="ruh">الرياض</SelectItem>
        <SelectItem id="jed">جدة</SelectItem>
      </Select>,
      { dir: 'rtl' },
    );
    const trigger = screen.getByRole('button', { name: /المدينة/ });
    expect(trigger).toHaveTextContent('اختر');
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('option', { name: 'جدة' }));
    expect(onChange).toHaveBeenCalledWith('jed');
    expect(trigger).toHaveTextContent('جدة');
  });
});

describe('Tabs', () => {
  it('switches panels with click and arrow keys', async () => {
    renderWithProvider(
      <Tabs>
        <TabList aria-label="أقسام الخدمة">
          <Tab id="a">نظرة عامة</Tab>
          <Tab id="b">المتطلبات</Tab>
        </TabList>
        <TabPanel id="a">محتوى أ</TabPanel>
        <TabPanel id="b">محتوى ب</TabPanel>
      </Tabs>,
      { dir: 'rtl' },
    );
    expect(screen.getByRole('tabpanel')).toHaveTextContent('محتوى أ');
    await userEvent.click(screen.getByRole('tab', { name: 'المتطلبات' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('محتوى ب');
    // In RTL, ArrowRight moves to the previous tab
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'نظرة عامة' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('Modal', () => {
  it('opens from a trigger, labels itself with the title and closes on Escape', async () => {
    renderWithProvider(
      <ModalTrigger>
        <Button>حذف</Button>
        <Modal title="حذف الطلب؟" description="لا يمكن التراجع." actions={(close) => <Button onPress={close}>إلغاء</Button>} />
      </ModalTrigger>,
      { dir: 'rtl' },
    );
    await userEvent.click(screen.getByRole('button', { name: 'حذف' }));
    const dialog = await screen.findByRole('dialog', { name: 'حذف الطلب؟' });
    expect(dialog).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('action receives close()', async () => {
    renderWithProvider(
      <ModalTrigger>
        <Button>فتح</Button>
        <Modal title="T" actions={(close) => <Button onPress={close}>تم</Button>} />
      </ModalTrigger>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'فتح' }));
    await userEvent.click(await screen.findByRole('button', { name: 'تم' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Accordion', () => {
  it('expands and collapses with aria-expanded', async () => {
    renderWithProvider(
      <Accordion>
        <AccordionItem id="1" title="ما مدة المعالجة؟">3 أيام عمل</AccordionItem>
      </Accordion>,
    );
    const btn = screen.getByRole('button', { name: 'ما مدة المعالجة؟' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('3 أيام عمل')).toBeVisible();
  });
});

describe('Breadcrumbs', () => {
  it('marks the last item as the current page', () => {
    renderWithProvider(<Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'الخدمات', href: '/s' }, { label: 'تجديد' }]} />, { dir: 'rtl' });
    const nav = screen.getByRole('navigation', { name: 'مسار التنقل' });
    const links = within(nav).getAllByRole('link');
    expect(links.at(-1)).toHaveAttribute('aria-current', 'page');
  });
});

describe('Pagination', () => {
  it('computes ranges with gaps', () => {
    expect(pageRange(1, 3)).toEqual([1, 2, 3]);
    expect(pageRange(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20]);
  });

  it('marks the current page and changes page', async () => {
    function Demo() {
      const [p, setP] = useState(2);
      return <Pagination page={p} totalPages={10} onChange={setP} />;
    }
    renderWithProvider(<Demo />, { dir: 'rtl' });
    expect(screen.getByRole('button', { name: 'صفحة 2' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: /التالي/ }));
    expect(screen.getByRole('button', { name: 'صفحة 3' })).toHaveAttribute('aria-current', 'page');
  });
});

describe('Progress', () => {
  it('exposes value to assistive tech', () => {
    renderWithProvider(<Progress label="رفع المستندات" value={40} />);
    const bar = screen.getByRole('progressbar', { name: 'رفع المستندات' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
  });
});

describe('Skeleton', () => {
  it('is hidden from screen readers', () => {
    const { container } = renderWithProvider(<Skeleton variant="card" />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});

describe('Toast', () => {
  it('announces through a live region that exists before the toast', async () => {
    renderWithProvider(<Toaster />, { dir: 'rtl' });
    const status = screen.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    act(() => {
      toast({ type: 'success', title: 'تم إرسال الطلب', duration: 0 });
    });
    await waitFor(() => expect(status).toHaveTextContent('تم إرسال الطلب'));
    const region = screen.getByRole('region', { name: 'الإشعارات' });
    expect(within(region).getByText('تم إرسال الطلب')).toBeInTheDocument();
    await userEvent.click(within(region).getByRole('button', { name: 'إغلاق' }));
    expect(within(region).queryByText('تم إرسال الطلب')).not.toBeInTheDocument();
  });

  it('errors are announced assertively', async () => {
    renderWithProvider(<Toaster />);
    const alert = screen.getByRole('alert');
    act(() => {
      toast({ type: 'error', title: 'Failed', duration: 0 });
    });
    await waitFor(() => expect(alert).toHaveTextContent('Failed'));
    act(() => {
      toast.dismiss(1e9);
    });
  });
});

describe('OTPInput', () => {
  it('fills from paste and calls onComplete', () => {
    const onComplete = vi.fn();
    renderWithProvider(<OTPInput label="رمز التحقق" length={4} onComplete={onComplete} />, { dir: 'rtl' });
    const boxes = screen.getAllByRole('textbox');
    expect(boxes).toHaveLength(4);
    fireEvent.paste(boxes[0], { clipboardData: { getData: () => '4831' } });
    expect(onComplete).toHaveBeenCalledWith('4831');
    expect(boxes[3]).toHaveValue('1');
  });

  it('advances on typing and converts Arabic-Indic digits', async () => {
    const onChange = vi.fn();
    renderWithProvider(<OTPInput length={4} onChange={onChange} label="code" />);
    const boxes = screen.getAllByRole('textbox');
    await userEvent.click(boxes[0]);
    await userEvent.keyboard('٤٨');
    expect(onChange).toHaveBeenLastCalledWith('48');
    expect(boxes[2]).toHaveFocus();
  });
});

describe('DropdownMenu', () => {
  it('opens a menu and runs an action', async () => {
    const onAction = vi.fn();
    renderWithProvider(
      <DropdownMenu trigger={<Button iconOnly iconStart={RiMoreLine} aria-label="إجراءات" />} onAction={onAction}>
        <MenuItem id="view">عرض</MenuItem>
        <MenuItem id="delete" icon={RiDeleteBinLine} destructive>
          حذف
        </MenuItem>
      </DropdownMenu>,
      { dir: 'rtl' },
    );
    await userEvent.click(screen.getByRole('button', { name: 'إجراءات' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'حذف' }));
    expect(onAction).toHaveBeenCalledWith('delete');
  });
});

describe('Stepper', () => {
  it('marks the current step', () => {
    renderWithProvider(<Stepper current={1} steps={[{ title: 'البيانات' }, { title: 'المستندات' }, { title: 'الدفع' }]} />, { dir: 'rtl' });
    const items = screen.getAllByRole('listitem');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
  });
});

describe('EmptyState & Card', () => {
  it('empty state shows a default Arabic title', () => {
    renderWithProvider(<EmptyState type="no-results" />, { dir: 'rtl' });
    expect(screen.getByRole('heading', { name: 'لا توجد نتائج' })).toBeInTheDocument();
  });

  it('card with href exposes a single link named by the title', () => {
    renderWithProvider(<Card title="تجديد جواز السفر" description="خلال 3 أيام" href="/passport" />);
    expect(screen.getByRole('link', { name: 'تجديد جواز السفر' })).toHaveAttribute('href', '/passport');
  });

  it('card renders children after the title, before the actions', () => {
    renderWithProvider(
      <Card title="ملخص الطلب" description="راجع البيانات" actions={<button>إرسال</button>}>
        <dl>
          <dt>الرقم</dt>
          <dd>#1043</dd>
        </dl>
      </Card>,
      { dir: 'rtl' },
    );
    const article = screen.getByRole('article');
    const text = article.textContent ?? '';
    expect(article.querySelector('dl')).not.toBeNull();
    expect(text.indexOf('راجع البيانات')).toBeLessThan(text.indexOf('الرقم'));
    expect(text.indexOf('الرقم')).toBeLessThan(text.indexOf('إرسال'));
  });
});

describe('Table', () => {
  it('renders a grid with sortable headers and selectable rows', async () => {
    const onSel = vi.fn();
    renderWithProvider(
      <Table aria-label="الطلبات" selectionMode="multiple" onSelectionChange={onSel}>
        <TableHeader>
          <Column isRowHeader allowsSorting>
            الطلب
          </Column>
          <Column>الحالة</Column>
        </TableHeader>
        <TableBody>
          <Row id="1">
            <Cell>#1043</Cell>
            <Cell>مكتمل</Cell>
          </Row>
        </TableBody>
      </Table>,
      { dir: 'rtl' },
    );
    const grid = screen.getByRole('grid', { name: 'الطلبات' });
    expect(within(grid).getAllByRole('row')).toHaveLength(2);
    const boxes = within(grid).getAllByRole('checkbox');
    expect(boxes).toHaveLength(2);
    await userEvent.click(boxes[1]);
    expect(onSel).toHaveBeenCalled();
  });
});

describe('a11y (axe)', () => {
  it('batch 2 static components have no violations', async () => {
    const { container } = renderWithProvider(
      <>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Page' }]} />
        <Pagination page={1} totalPages={5} onChange={() => {}} />
        <Progress label="Upload" value={50} />
        <Stepper current={0} steps={[{ title: 'A' }, { title: 'B' }]} />
        <EmptyState type="no-data" />
        <Card title="Card" description="Text" />
        <Accordion>
          <AccordionItem id="x" title="Q">
            A
          </AccordionItem>
        </Accordion>
        <Tabs>
          <TabList aria-label="Tabs">
            <Tab id="1">One</Tab>
          </TabList>
          <TabPanel id="1">P</TabPanel>
        </Tabs>
        <OTPInput label="Code" length={4} />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
