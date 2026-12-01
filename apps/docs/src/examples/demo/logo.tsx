/**
 * Placeholder logo for the examples: a fictional ministry. Replace it with your entity's
 * official logo file (<img src alt>). Text uses currentColor, so it works on light and dark bars.
 */
export function DemoLogo({ label = 'وزارة الخدمات العامة — الصفحة الرئيسية' }: { label?: string }) {
  return (
    <svg width="236" height="54" viewBox="0 0 236 54" role="img" aria-label={label} style={{ direction: 'ltr' }}>
      <g transform="translate(209 27)" fill="#b8a678">
        <rect x="-17" y="-17" width="34" height="34" rx="4" />
        <rect x="-17" y="-17" width="34" height="34" rx="4" transform="rotate(45)" />
        <circle r="9" fill="#002623" />
        <circle r="5" />
      </g>
      <text x="182" y="25" textAnchor="end" fill="currentColor" fontSize="16" fontWeight="600" fontFamily="inherit">
        وزارة الخدمات العامة
      </text>
      <text x="182" y="43" textAnchor="end" fill="currentColor" fontSize="9" letterSpacing="0.4" fontFamily="inherit" opacity="0.85">
        MINISTRY OF PUBLIC SERVICES
      </text>
    </svg>
  );
}
