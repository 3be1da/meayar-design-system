/** A ruler: "معيار" means a standard, a measure. Ticks at 4px steps like the spacing scale. */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" fill="var(--color-background-brand)" />
      <g stroke="var(--color-text-inverse)" strokeWidth="1.8" strokeLinecap="round">
        <path d="M7 20h14" />
        <path d="M8 20v-9" />
        <path d="M12 20v-5" />
        <path d="M16 20v-7" />
        <path d="M20 20v-5" />
      </g>
    </svg>
  );
}
