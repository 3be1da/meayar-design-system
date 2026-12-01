import { useState } from 'react';
import { Button as AriaButton, Dialog, Modal, ModalOverlay, ToggleButton, Tooltip, TooltipTrigger } from 'react-aria-components';
import { RiMenuLine, RiMoonLine, RiSearchLine, RiSunLine, RiTranslate2, RiCloseLine } from '@remixicon/react';
import { clsx } from 'clsx';
import { Logo } from './Logo';
import { href, navigate } from './router';
import { groupOf } from './nav';
import { useSettings } from './settings';
import { Sidebar } from './Sidebar';
import s from './layout.module.css';

const LINKS = [
  { slug: 'introduction', label: 'المستندات', group: 'البداية' },
  { slug: 'colors', label: 'الأسس', group: 'الأسس' },
  { slug: 'button', label: 'المكونات', group: 'المكونات' },
];

export function Header({ route, onSearch }: { route: string; onSearch: () => void }) {
  const { theme, setTheme, previewDir, setPreviewDir } = useSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentGroup = groupOf(route)?.title;

  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <AriaButton className={clsx(s.iconBtn, s.menuBtn)} onPress={() => setMenuOpen(true)} aria-label="القائمة">
          <RiMenuLine size={20} />
        </AriaButton>
        <a href={href('home')} className={s.brand} onClick={(e) => { e.preventDefault(); navigate('home'); }}>
          <Logo />
          <span className={s.brandName}>معيار</span>
          <span className={s.brandSub}>UI</span>
        </a>
        <nav className={s.topnav} aria-label="الأقسام">
          {LINKS.map((l) => (
            <a key={l.slug} href={href(l.slug)} aria-current={currentGroup === l.group ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={s.headerEnd}>
          <AriaButton className={s.search} onPress={onSearch}>
            <RiSearchLine size={16} />
            <span className={s.searchText}>ابحث في المستندات…</span>
            <kbd className={s.kbd} dir="ltr" aria-hidden>⌘K</kbd>
          </AriaButton>

          <TooltipTrigger delay={300}>
            <ToggleButton
              className={s.iconBtn}
              isSelected={previewDir === 'ltr'}
              onChange={(ltr) => setPreviewDir(ltr ? 'ltr' : 'rtl')}
              aria-label="اتجاه المعاينات: الإنجليزية"
            >
              <RiTranslate2 size={18} />
              <span className={s.dirBadge}>{previewDir === 'rtl' ? 'ع' : 'EN'}</span>
            </ToggleButton>
            <Tooltip className={s.tip} offset={6}>
              {previewDir === 'rtl' ? 'المعاينات بالعربية — اضغط للإنجليزية' : 'Previews in English — اضغط للعربية'}
            </Tooltip>
          </TooltipTrigger>

          <TooltipTrigger delay={300}>
            <AriaButton
              className={s.iconBtn}
              onPress={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            >
              {theme === 'dark' ? <RiSunLine size={18} /> : <RiMoonLine size={18} />}
            </AriaButton>
            <Tooltip className={s.tip} offset={6}>
              {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            </Tooltip>
          </TooltipTrigger>
        </div>
      </div>

      <ModalOverlay isOpen={menuOpen} onOpenChange={setMenuOpen} isDismissable className={s.overlay}>
        <Modal className={s.drawer}>
          <Dialog aria-label="القائمة" className={s.drawerDialog}>
            <div className={s.drawerHead}>
              <a href={href('home')} className={s.brand} onClick={() => setMenuOpen(false)}>
                <Logo />
                <span className={s.brandName}>معيار</span>
              </a>
              <AriaButton className={s.iconBtn} slot="close" aria-label="إغلاق">
                <RiCloseLine size={20} />
              </AriaButton>
            </div>
            <Sidebar route={route} onNavigate={() => setMenuOpen(false)} />
          </Dialog>
        </Modal>
      </ModalOverlay>
    </header>
  );
}
