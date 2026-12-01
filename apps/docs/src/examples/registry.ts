import type { ComponentType } from 'react';

// Every file in this folder is a live example. Its default export renders in the preview,
// and its raw source is what the "الكود" tab shows — so the code always matches the preview.
const modules = import.meta.glob<{ default: ComponentType }>('./*.tsx', { eager: true });
const sources = import.meta.glob<string>('./*.tsx', { eager: true, query: '?raw', import: 'default' });

export const EXAMPLES: Record<string, { Component: ComponentType; source: string }> = {};
for (const path in modules) {
  const name = path.replace('./', '').replace('.tsx', '');
  EXAMPLES[name] = { Component: modules[path].default, source: sources[path] };
}
