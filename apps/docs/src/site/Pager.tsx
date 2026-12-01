import { RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react';
import { ALL } from './nav';
import { href } from './router';
import s from './layout.module.css';

/** Previous / next page links at the bottom of every doc page. */
export function Pager({ route }: { route: string }) {
  const i = ALL.findIndex((x) => x.slug === route);
  if (i < 0) return null;
  const prev = ALL[i - 1];
  const next = ALL[i + 1];
  return (
    <nav className={s.pager} aria-label="الصفحات">
      {prev ? (
        <a href={href(prev.slug)} className={s.pagerLink}>
          <span className={s.pagerLabel}><RiArrowRightSLine size={16} /> السابق</span>
          <span className={s.pagerTitle}>{prev.title}</span>
        </a>
      ) : <span />}
      {next && (
        <a href={href(next.slug)} className={s.pagerLink} data-next>
          <span className={s.pagerLabel}>التالي <RiArrowLeftSLine size={16} /></span>
          <span className={s.pagerTitle}>{next.title}</span>
        </a>
      )}
    </nav>
  );
}
