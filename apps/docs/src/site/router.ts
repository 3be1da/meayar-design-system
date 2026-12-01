import { useEffect, useSyncExternalStore } from 'react';

/**
 * Tiny router. The current page lives in memory, so navigation works even where the
 * browser blocks normal link navigation (sandboxed previews, file viewers). When the
 * address bar is available, the page is also mirrored to the hash (#button, #colors)
 * so links stay shareable and Back/Forward work.
 */
const fromHash = () => {
  try {
    return decodeURIComponent(window.location.hash.replace(/^#/, '')) || 'home';
  } catch {
    return 'home';
  }
};

let current = fromHash();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function set(slug: string, scroll = true) {
  if (slug === current) {
    if (scroll) window.scrollTo({ top: 0 });
    return;
  }
  current = slug;
  emit();
  if (scroll) window.scrollTo({ top: 0 });
}

export function navigate(slug: string) {
  set(slug);
  try {
    const target = slug === 'home' ? window.location.pathname + window.location.search : `#${slug}`;
    window.history.pushState(null, '', target);
  } catch {
    /* history blocked in this viewer: in-memory navigation still works */
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => set(fromHash()));
  window.addEventListener('popstate', () => set(fromHash()));
}

export function useRoute() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
  );
}

export const href = (slug: string) => (slug === 'home' ? '#' : `#${slug}`);

/**
 * Catches clicks on every in-site link (`href="#…"`) and routes them in memory.
 * Links to sections inside a page (`#h-…`) scroll instead.
 */
export function useLinkInterceptor(isRoute: (slug: string) => boolean) {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      const raw = a?.getAttribute('href');
      if (!a || raw == null || !raw.startsWith('#')) return;
      e.preventDefault();
      const slug = decodeURIComponent(raw.slice(1)) || 'home';
      if (isRoute(slug)) navigate(slug);
      else document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, [isRoute]);
}
