import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import s from './layout.module.css';

interface Heading {
  id: string;
  text: string;
  level: number;
}

/** Builds "في هذه الصفحة" from the rendered h2/h3 headings and highlights the one in view. */
export function Toc({ route }: { route: string }) {
  const [items, setItems] = useState<Heading[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const read = () => {
      const hs = Array.from(document.querySelectorAll<HTMLElement>('#main article h2[id], #main article h3[id]'));
      setItems(hs.map((h) => ({ id: h.id, text: h.dataset.toc ?? h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 })));
      return hs;
    };
    const hs = read();
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-72px 0px -65% 0px' },
    );
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [route]);

  if (!items.length) return null;
  return (
    <div className={s.tocInner}>
      <p className={s.tocTitle}>في هذه الصفحة</p>
      <ul>
        {items.map((i) => (
          <li key={i.id} data-level={i.level}>
            <a
              href={`#${i.id}`}
              className={clsx(s.tocLink, active === i.id && s.tocActive)}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setActive(i.id);
              }}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
