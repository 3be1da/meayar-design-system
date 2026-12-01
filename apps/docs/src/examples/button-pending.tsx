import { useState } from 'react';
import { Button } from '@meayar/react';

// isPending keeps focus on the button and announces the loading state to screen readers.
export default function ButtonPending() {
  const [pending, setPending] = useState(false);
  return (
    <Button
      isPending={pending}
      onPress={() => {
        setPending(true);
        setTimeout(() => setPending(false), 2000);
      }}
    >
      حفظ التغييرات
    </Button>
  );
}
