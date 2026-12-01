import type { Preview } from '@storybook/react-vite';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@meayar/tokens/fonts.css';
import '@meayar/tokens/tokens.css';
import '@meayar/tokens/text-styles.css';
import { MeayarProvider } from '../packages/react/src/provider/MeayarProvider';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    direction: {
      description: 'اتجاه الصفحة / Direction',
      toolbar: {
        title: 'Direction',
        icon: 'transfer',
        items: [
          { value: 'rtl', title: 'العربية (RTL)' },
          { value: 'ltr', title: 'English (LTR)' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Light / Dark',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    font: {
      description: 'Font mode',
      toolbar: {
        title: 'Font',
        icon: 'paragraph',
        items: [
          { value: 'qomra', title: 'itf Qomra Arabic' },
          { value: 'ibm', title: 'IBM Plex Sans Arabic' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { direction: 'rtl', theme: 'light', font: 'qomra' },
  decorators: [
    (Story, { globals }) => (
      <MeayarProvider
        locale={globals.direction === 'ltr' ? 'en-US' : 'ar-SA'}
        theme={globals.theme}
        font={globals.font}
        style={{ background: 'var(--color-background-page)', padding: 24, minHeight: '100%' }}
      >
        <Story />
      </MeayarProvider>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['مقدمة', 'Foundations', 'Components'] },
    },
  },
};

export default preview;
