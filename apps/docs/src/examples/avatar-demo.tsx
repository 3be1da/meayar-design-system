import { Avatar } from '@meayar/react';

export default function AvatarDemo() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar size="lg" name="سارة يوسف" initials="سي" status="online" />
      <Avatar size="lg" name="Omar Khalid" status="offline" />
      <Avatar size="lg" />
    </div>
  );
}
