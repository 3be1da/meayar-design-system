import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ButtonGroup, ButtonGroupItem } from '@meayar/react';
import { RiComputerLine, RiSmartphoneLine } from '@remixicon/react';

/**
 * Docs helper: shows page-level components (Header, Footer) at a real desktop width,
 * scaled down to fit the preview, or at phone width. Not part of the library.
 */
export function Viewport({ children, desktop = 1280 }: { children: ReactNode; desktop?: number }) {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop');
  const box = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(desktop);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const w = mode === 'desktop' ? desktop : 390;
  const zoom = Math.min(1, avail / w);
  return (
    <div style={{ width: '100%', display: 'grid', gap: 12 }}>
      <ButtonGroup
        aria-label="عرض المعاينة"
        selectionMode="single"
        selectedKeys={[mode]}
        onSelectionChange={(k) => setMode([...k][0] as 'desktop' | 'mobile')}
        size="sm"
      >
        <ButtonGroupItem id="desktop" icon={RiComputerLine}>
          سطح المكتب
        </ButtonGroupItem>
        <ButtonGroupItem id="mobile" icon={RiSmartphoneLine}>
          جوال
        </ButtonGroupItem>
      </ButtonGroup>
      <div ref={box} style={{ width: '100%', overflow: 'hidden' }}>
        <div style={{ width: w, zoom, marginInline: 'auto', boxShadow: '0 0 0 1px var(--color-border-subtle)' }}>{children}</div>
      </div>
    </div>
  );
}
