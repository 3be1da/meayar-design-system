import { Popover, PopoverTrigger, Button } from '@meayar/react';

export default function PopoverPlacement() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {(['top', 'bottom', 'start', 'end'] as const).map((p) => (
        <PopoverTrigger key={p}>
          <Button size="sm" hierarchy="outlined" color="gray">
            {p}
          </Button>
          <Popover placement={p} width={220} aria-label={`مثال ${p}`}>
            <p>نافذة عائمة بلا عنوان، تُغلق بـ Escape أو بالنقر خارجها.</p>
          </Popover>
        </PopoverTrigger>
      ))}
    </div>
  );
}
