import { Avatar } from '@meayar/react';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'huge', 'xhuge'] as const;

export default function AvatarSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {SIZES.map((s) => (
        <Avatar key={s} size={s} name="Sara Yousef" />
      ))}
    </div>
  );
}
