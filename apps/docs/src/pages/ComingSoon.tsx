import { Tag } from '@meayar/react';
import { RiFigmaLine, RiCheckLine, RiLoader4Line, RiTimeLine } from '@remixicon/react';
import { PageHeader, H2, P, DataTable, C, Callout } from '../site/Doc';
import { href } from '../site/router';
import type { Upcoming } from './upcoming';
import s from './pages.module.css';

const toProp = (figma: string) =>
  figma
    .split(' / ')
    .map((p) => p.replace(/\s*\(.*\)/, '').trim())
    .map((p) => (p === 'State' ? 'isDisabled / isInvalid' : p.charAt(0).toLowerCase() + p.slice(1).replace(/\s(\w)/g, (_, c) => c.toUpperCase())))
    .join(' / ');

export function ComingSoon({ item }: { item: Upcoming }) {
  const steps = [
    { label: 'التصميم في فيجما', done: !!item.figma, active: !item.figma },
    { label: 'البرمجة في React', done: false, active: !!item.figma && item.batch === 2 },
    { label: 'التوثيق والأمثلة', done: false, active: false },
  ];
  return (
    <>
      <PageHeader
        title={item.title}
        en={item.en}
        description={item.description}
        meta={
          <>
            <Tag size="lg" color={item.batch === 2 ? 'yellow' : 'gray'} iconStart={RiTimeLine}>
              {item.batch === 2 ? 'قريباً — الدفعة الثانية' : 'لاحقاً — الدفعة الثالثة'}
            </Tag>
            {item.figma ? (
              <Tag size="lg" hierarchy="outlined" iconStart={RiFigmaLine}>
                Figma: {item.figma}
              </Tag>
            ) : (
              <Tag size="lg" hierarchy="outlined" color="red">
                غير موجود في فيجما بعد
              </Tag>
            )}
          </>
        }
      />

      <div className={s.soon}>
        <div className={s.soonStage} aria-hidden="true">
          <span className={s.soonBlock} />
          <span className={s.soonBlock} data-w="short" />
          <span className={s.soonBlock} data-w="mid" />
        </div>
        <p className={s.soonText}>جاري العمل على هذا المكوّن</p>
      </div>

      <H2>الحالة</H2>
      <ol className={s.timeline}>
        {steps.map((st) => (
          <li key={st.label} data-state={st.done ? 'done' : st.active ? 'active' : 'todo'}>
            <span className={s.timelineDot}>
              {st.done ? <RiCheckLine size={14} /> : st.active ? <RiLoader4Line size={14} /> : null}
            </span>
            <span>{st.label}</span>
            <span className={s.timelineState}>{st.done ? 'مكتمل' : st.active ? 'جارٍ' : 'لم يبدأ'}</span>
          </li>
        ))}
      </ol>

      {item.props.length > 0 && (
        <>
          <H2>الخصائص المخطط لها</H2>
          <P>من خصائص المكوّن في فيجما. الأسماء النهائية قد تتغير قليلاً عند البرمجة.</P>
          <DataTable
            head={['في فيجما', 'القيم', 'في React']}
            rows={item.props.map(([f, v]) => [<C>{f}</C>, <span dir="ltr">{v}</span>, <C>{toProp(f)}</C>])}
          />
        </>
      )}

      <Callout type={item.figma ? 'info' : 'warning'} title={item.figma ? 'حتى يصبح جاهزاً' : 'يحتاج تصميماً أولاً'}>
        <p>
          {item.figma ? (
            <>
              ابنِ الواجهة مؤقتاً بالمكونات المتوفرة والتوكنز (<a href={href('colors')}>الألوان</a>،{' '}
              <a href={href('spacing')}>المسافات</a>)، وستُستبدل بالمكوّن عند صدوره دون تغيير في الألوان.
            </>
          ) : (
            <>هذا المكوّن مذكور في تقرير فحص نظام التصميم لكنه غير مرسوم في ملف فيجما. يبدأ العمل عليه في الكود بعد اعتماد تصميمه.</>
          )}
        </p>
      </Callout>
    </>
  );
}
