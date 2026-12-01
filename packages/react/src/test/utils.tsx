import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import { configureAxe } from 'vitest-axe';
import { MeayarProvider } from '../provider/MeayarProvider';

/** Render inside the provider. Pass `dir: 'rtl'` to test the Arabic layout. */
export function renderWithProvider(ui: ReactElement, { dir = 'ltr', ...options }: RenderOptions & { dir?: 'ltr' | 'rtl' } = {}) {
  return render(<MeayarProvider locale={dir === 'rtl' ? 'ar-SY' : 'en-US'}>{ui}</MeayarProvider>, options);
}

/** axe for jsdom. Color contrast can't be measured without a real renderer; Storybook's a11y panel checks it. */
export const axe = configureAxe({ rules: { 'color-contrast': { enabled: false } } });
