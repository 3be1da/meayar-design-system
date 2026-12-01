import { NAV } from './nav';
import { href } from './router';
import s from './layout.module.css';

export function Sidebar({ route, onNavigate }: { route: string; onNavigate?: () => void }) {
  return (
    <nav className={s.sideNav}>
      {NAV.map((g) => (
        <div key={g.title} className={s.sideGroup}>
          <h4 className={s.sideTitle}>{g.title}</h4>
          <ul>
            {g.items.map((i) => (
              <li key={i.slug}>
                <a href={href(i.slug)} aria-current={route === i.slug ? 'page' : undefined} onClick={onNavigate} className={s.sideLink} data-soon={i.badge === 'قريباً' || undefined}>
                  <span>{i.title}</span>
                  {g.title === 'المكونات' && i.badge !== 'قريباً' && <span className={s.sideEn} dir="ltr">{i.en}</span>}
                  {i.badge && <span className={s.sideBadge} data-kind={i.badge === 'قريباً' ? 'soon' : undefined}>{i.badge}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
