import { Button as AriaButton } from 'react-aria-components';
import { RiCheckboxCircleFill, RiCloseCircleFill, RiErrorWarningFill, RiInformationFill, RiCloseLine } from '@remixicon/react';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { useStrings } from '../../i18n/strings';
import styles from './Toast.module.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  /** Figma: Type. Default `info`. */
  type?: ToastType;
  title: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Figma: Action. A text button, e.g. { label: 'تراجع', onAction: undo }. */
  action?: { label: string; onAction: () => void };
  /** Milliseconds before it closes. Errors stay until closed. Default 5000; `0` = never. */
  duration?: number;
  /**
   * Text read by screen readers. Defaults to the title and description when they are strings;
   * pass it when they are elements.
   */
  announcement?: string;
}

interface ToastItem extends ToastOptions {
  id: number;
}

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/**
 * Show a toast from anywhere (event handlers, after a request…). Render `<Toaster />`
 * once inside `MeayarProvider`. Returns an id you can pass to `toast.dismiss`.
 *
 * ```ts
 * toast({ type: 'success', title: 'تم إرسال الطلب', description: 'رقم الطلب 2026-1043' });
 * ```
 */
export function toast(options: ToastOptions) {
  const id = nextId++;
  items = [...items, { ...options, id }].slice(-4);
  emit();
  return id;
}
toast.dismiss = (id: number) => {
  items = items.filter((t) => t.id !== id);
  emit();
};

const ICONS = { success: RiCheckboxCircleFill, error: RiCloseCircleFill, warning: RiErrorWarningFill, info: RiInformationFill };
const textOf = (n: ReactNode) => (typeof n === 'string' || typeof n === 'number' ? String(n) : '');

export interface ToasterProps {
  /** Corner. Uses logical sides: `bottom-end` is bottom-left in Arabic. Default `bottom-end`. */
  placement?: 'bottom-end' | 'bottom-start' | 'top-end' | 'top-start' | 'top' | 'bottom';
}

/**
 * Renders the toasts. Add it once, near the root, inside `MeayarProvider`. Figma: `Toast`.
 *
 * Screen readers: two live regions (polite for status, assertive for errors) are in the page
 * from the start and stay empty until a toast appears. Live regions inserted together with
 * their message are often not announced, so the visible toasts themselves are not live regions.
 */
export function Toaster({ placement = 'bottom-end' }: ToasterProps) {
  const t = useStrings();
  const list = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => items,
    () => items,
  );

  const [polite, setPolite] = useState('');
  const [assertive, setAssertive] = useState('');
  const announced = useRef(new Set<number>());
  useEffect(() => {
    for (const item of list) {
      if (announced.current.has(item.id)) continue;
      announced.current.add(item.id);
      const text = item.announcement ?? [textOf(item.title), textOf(item.description)].filter(Boolean).join('. ');
      if (!text) continue;
      // Clear first so the same message twice in a row is announced again
      const set = item.type === 'error' ? setAssertive : setPolite;
      set('');
      setTimeout(() => set(text), 50);
    }
  }, [list]);

  return (
    <>
      <div className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
        {polite}
      </div>
      <div className={styles.srOnly} role="alert" aria-live="assertive" aria-atomic="true">
        {assertive}
      </div>
      <section aria-label={t('notifications')} className={styles.region} data-placement={placement}>
        {list.map((item) => (
          <ToastView key={item.id} item={item} closeLabel={t('close')} />
        ))}
      </section>
    </>
  );
}

function ToastView({ item, closeLabel }: { item: ToastItem; closeLabel: string }) {
  const type = item.type ?? 'info';
  const duration = item.duration ?? (type === 'error' ? 0 : 5000);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pause = () => clearTimeout(timer.current);
  const start = () => {
    pause(); // never two timers at once (hover + focus)
    if (duration > 0) timer.current = setTimeout(() => toast.dismiss(item.id), duration);
  };
  useEffect(() => {
    start();
    return pause;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start once per toast
  }, []);

  return (
    <div className={styles.toast} data-type={type} onMouseEnter={pause} onMouseLeave={start} onFocus={pause} onBlur={start}>
      <span className={styles.icon}>
        <Icon icon={ICONS[type]} size={20} />
      </span>
      <div className={styles.body}>
        <p className={styles.title}>{item.title}</p>
        {item.description && <p className={styles.description}>{item.description}</p>}
        {item.action && (
          <AriaButton
            className={styles.action}
            onPress={() => {
              item.action!.onAction();
              toast.dismiss(item.id);
            }}
          >
            {item.action.label}
          </AriaButton>
        )}
      </div>
      <AriaButton className={styles.close} onPress={() => toast.dismiss(item.id)} aria-label={closeLabel}>
        <Icon icon={RiCloseLine} size={16} />
      </AriaButton>
    </div>
  );
}
