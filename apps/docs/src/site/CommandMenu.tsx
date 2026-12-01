import { useEffect, useMemo, useRef, useState } from 'react';
import { Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { RiFileTextLine, RiLayoutGridLine, RiPaletteLine, RiSearchLine, RiCornerDownLeftLine } from '@remixicon/react';
import { clsx } from 'clsx';
import { NAV } from './nav';
import { navigate } from './router';
import s from './command.module.css';

const ICON: Record<string, typeof RiFileTextLine> = { البداية: RiFileTextLine, الأسس: RiPaletteLine, المكونات: RiLayoutGridLine };

/** Strip Arabic diacritics and unify alef/yaa forms so "انشاء" finds "إنشاء". */
const norm = (t: string) =>
  t
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');

export function CommandMenu({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState('');
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const n = norm(q.trim());
    return NAV.map((g) => ({
      ...g,
      items: g.items.filter((i) => !n || norm(i.title).includes(n) || norm(i.en).includes(n) || norm(i.slug).includes(n)),
    })).filter((g) => g.items.length);
  }, [q]);
  const flat = results.flatMap((g) => g.items);

  useEffect(() => {
    setIndex(0);
  }, [q]);
  useEffect(() => {
    if (!isOpen) setQ('');
  }, [isOpen]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const go = (slug: string) => {
    onOpenChange(false);
    navigate(slug);
  };

  return (
    <ModalOverlay isOpen={isOpen} onOpenChange={onOpenChange} isDismissable className={s.overlay}>
      <Modal className={s.modal}>
        <Dialog aria-label="البحث في المستندات" className={s.dialog}>
          <div className={s.inputRow}>
            <RiSearchLine size={18} aria-hidden />
            <input
              autoFocus
              className={s.input}
              placeholder="ابحث عن مكوّن أو صفحة… (Button، ألوان، RTL)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              role="combobox"
              aria-expanded="true"
              aria-controls="cmd-list"
              aria-activedescendant={flat[index] ? `cmd-${flat[index].slug}` : undefined}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setIndex((i) => Math.min(i + 1, flat.length - 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setIndex((i) => Math.max(i - 1, 0));
                } else if (e.key === 'Enter' && flat[index]) {
                  e.preventDefault();
                  go(flat[index].slug);
                }
              }}
            />
            <kbd className={s.esc} dir="ltr">Esc</kbd>
          </div>
          <div className={s.list} id="cmd-list" role="listbox" ref={listRef}>
            {!flat.length && <p className={s.empty}>لا توجد نتائج لـ «{q}». جرّب اسم المكوّن بالإنجليزية.</p>}
            {results.map((g) => {
              const Icon = ICON[g.title];
              return (
                <div key={g.title} role="group" aria-label={g.title}>
                  <p className={s.groupTitle}>{g.title}</p>
                  {g.items.map((i) => {
                    const active = flat[index]?.slug === i.slug;
                    return (
                      <div
                        key={i.slug}
                        id={`cmd-${i.slug}`}
                        role="option"
                        aria-selected={active}
                        data-active={active}
                        className={clsx(s.item, active && s.active)}
                        onMouseMove={() => setIndex(flat.indexOf(i))}
                        onClick={() => go(i.slug)}
                      >
                        <Icon size={16} aria-hidden />
                        <span>{i.title}</span>
                        <span className={s.en} dir="ltr">{i.en}</span>
                        {active && <RiCornerDownLeftLine size={14} className={s.enter} aria-hidden />}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <div className={s.footer}>
            <span><kbd dir="ltr">↑↓</kbd> للتنقل</span>
            <span><kbd dir="ltr">Enter</kbd> للفتح</span>
            <span><kbd dir="ltr">⌘K</kbd> أو <kbd>/</kbd> للبحث من أي مكان</span>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
