import { MeayarProvider, Button, TextField } from '@meayar/react';

// Same components, two directions. Nothing in the components changes; only the provider.
export default function ProviderDemo() {
  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', width: '100%' }}>
      <MeayarProvider locale="ar-SY" style={{ display: 'grid', gap: 12 }}>
        <TextField label="رقم الموبايل" type="tel" prefix="+963" placeholder="9XX XXX XXX" />
        <Button>متابعة</Button>
      </MeayarProvider>
      <MeayarProvider locale="en-US" style={{ display: 'grid', gap: 12 }}>
        <TextField label="Mobile number" type="tel" prefix="+963" placeholder="9XX XXX XXX" />
        <Button>Continue</Button>
      </MeayarProvider>
    </div>
  );
}
