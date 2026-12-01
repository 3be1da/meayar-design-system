/**
 * Components that exist in Figma (Foundations - MEAYAR) but are not built in React yet.
 * Each gets a "قريباً" page listing its Figma properties, so developers know what's coming.
 * When a component ships, remove it here and add a real page in components.tsx.
 */
export interface Upcoming {
  slug: string;
  title: string;
  en: string;
  description: string;
  /** Figma component set name and variant count. */
  figma: string | null;
  /** Figma properties → planned React props. */
  props: [figmaProp: string, values: string][];
  batch: 2 | 3;
}

export const UPCOMING: Upcoming[] = [];
