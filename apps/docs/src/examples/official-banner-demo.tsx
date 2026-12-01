import { OfficialBanner } from '@meayar/react';

// Place it first in <body>, above the site header, on every page.
export default function OfficialBannerDemo() {
  return (
    <div style={{ width: '100%' }}>
      <OfficialBanner defaultExpanded />
    </div>
  );
}
