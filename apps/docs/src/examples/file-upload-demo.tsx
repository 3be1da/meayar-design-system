import { useEffect, useState } from 'react';
import { FileUpload, FileItem } from '@meayar/react';

type Upload = { id: number; name: string; size: number; progress: number; status: 'uploading' | 'uploaded' | 'failed'; error?: string };

// Uploads are simulated here. In your app, update progress from your upload request.
export default function FileUploadDemo() {
  const [files, setFiles] = useState<Upload[]>([
    { id: 1, name: 'صورة الهوية الشخصية.pdf', size: 1_200_000, progress: 100, status: 'uploaded' },
  ]);
  useEffect(() => {
    const t = setInterval(() => {
      setFiles((fs) => fs.map((f) => (f.status === 'uploading' ? { ...f, progress: Math.min(100, f.progress + 20), status: f.progress >= 80 ? 'uploaded' : 'uploading' } : f)));
    }, 400);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <FileUpload
        label="المستندات المطلوبة"
        description="PDF أو JPG، حتى 5 ميجابايت للملف."
        accept={['application/pdf', 'image/jpeg']}
        maxSize={5 * 1024 * 1024}
        allowsMultiple
        onFiles={(list) => setFiles((fs) => [...fs, ...list.map((f, i) => ({ id: Date.now() + i, name: f.name, size: f.size, progress: 0, status: 'uploading' as const }))])}
        onReject={(bad) =>
          setFiles((fs) => [
            ...fs,
            ...bad.map((b, i) => ({ id: Date.now() + i, name: b.file.name, size: b.file.size, progress: 0, status: 'failed' as const, error: b.reason === 'size' ? 'الملف أكبر من 5 ميجابايت.' : 'نوع الملف غير مدعوم.' })),
          ])
        }
      >
        {files.map((f) => (
          <FileItem key={f.id} name={f.name} size={f.size} status={f.status} progress={f.progress} error={f.error} onRemove={() => setFiles((fs) => fs.filter((x) => x.id !== f.id))} />
        ))}
      </FileUpload>
    </div>
  );
}
