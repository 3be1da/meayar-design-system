import { Slider } from '@meayar/react';

export default function SliderDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'grid', gap: 32 }}>
      <Slider label="مدة القرض (بالأشهر)" defaultValue={24} minValue={6} maxValue={60} step={6} rangeLabels={['6', '60']} />
      <Slider
        label="نطاق السعر"
        defaultValue={[250_000, 700_000]}
        minValue={0}
        maxValue={1_000_000}
        step={50_000}
        thumbLabels={['أدنى سعر', 'أعلى سعر']}
        formatOptions={{ notation: 'compact' }}
        rangeLabels={['0', '1M ل.س']}
      />
      <Slider label="غير متاح" defaultValue={40} isDisabled />
    </div>
  );
}
