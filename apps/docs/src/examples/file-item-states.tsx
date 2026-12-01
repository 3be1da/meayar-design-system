import { FileItem } from '@meayar/react';

export default function FileItemStates() {
  return (
    <ul style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
      <FileItem name="عقد الإيجار.pdf" size={2_400_000} status="uploading" progress={45} onRemove={() => {}} />
      <FileItem name="شهادة السكن.pdf" size={850_000} status="uploaded" onRemove={() => {}} />
      <FileItem name="صورة شخصية.heic" status="failed" error="نوع الملف غير مدعوم. استخدم JPG أو PNG." onRetry={() => {}} onRemove={() => {}} />
    </ul>
  );
}
