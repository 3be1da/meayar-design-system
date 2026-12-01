import { useEffect, useState } from 'react';
import { MeayarProvider } from '@meayar/react';
import { SettingsProvider, useSettings } from './settings';
import { useRoute, useLinkInterceptor } from './router';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Toc } from './Toc';
import { CommandMenu } from './CommandMenu';
import { Pager } from './Pager';
import { PAGES } from '../pages';
import { NotFound } from '../pages/NotFound';
import { find } from './nav';
import s from './layout.module.css';

const isRoute = (slug: string) => slug in PAGES;

export function App() {
  return (
    <SettingsProvider>
      <Shell />
    </SettingsProvider>
  );
}

function Shell() {
  const { theme } = useSettings();
  const route = useRoute();
  useLinkInterceptor(isRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const Page = PAGES[route] ?? NotFound;
  const isHome = route === 'home';

  useEffect(() => {
    const item = find(route);
    document.title = item ? `${item.title} — معيار UI` : 'معيار UI';
  }, [route]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  return (
    <MeayarProvider locale="ar-SY" theme={theme} className={s.app}>
      <a href="#main" className={s.skip} onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        تخطَّ إلى المحتوى
      </a>
      <Header route={route} onSearch={() => setSearchOpen(true)} />
      {isHome ? (
        <main id="main" tabIndex={-1} className={s.home}>
          <Page />
        </main>
      ) : (
        <div className={s.layout}>
          <aside className={s.sidebar} aria-label="التنقل في المستندات">
            <Sidebar route={route} />
          </aside>
          <main id="main" tabIndex={-1} className={s.main} key={route}>
            <article className={s.article}>
              <Page />
            </article>
            <Pager route={route} />
          </main>
          <aside className={s.toc} aria-label="في هذه الصفحة">
            <Toc route={route} />
          </aside>
        </div>
      )}
      <footer className={s.footer}>
        <div className={s.footerInner}>
          نظام التصميم <strong>معيار</strong> · مبني من ملف فيجما Foundations - MEAYAR · React Aria و CSS Modules
        </div>
      </footer>
      <CommandMenu isOpen={searchOpen} onOpenChange={setSearchOpen} />
    </MeayarProvider>
  );
}
