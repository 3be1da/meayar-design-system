import { PageFeedback } from '@meayar/react';

export default function PageFeedbackDemo() {
  return (
    <div style={{ width: '100%' }}>
      <PageFeedback
        reportHref="#"
        onSubmit={async (result) => {
          // send to your analytics or feedback API
          await new Promise((r) => setTimeout(r, 600));
          console.log(result);
        }}
      />
    </div>
  );
}
