import { Tag } from '@meayar/react';

const COLORS = ['gray', 'primary', 'green', 'red', 'yellow', 'gold', 'blue'] as const;

export default function TagColors() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['filled', 'secondary', 'outlined'] as const).map((h) => (
        <div key={h} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {COLORS.map((c) => (
            <Tag key={c} hierarchy={h} color={c}>{c}</Tag>
          ))}
        </div>
      ))}
    </div>
  );
}
