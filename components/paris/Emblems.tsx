/** Flag of Sierra Leone (green, white, blue; 3:2). */
export function SierraLeoneFlag({ label, className }: { label: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 40" role="img" aria-label={label}>
      <rect width="60" height="13.34" fill="#1EB53A" />
      <rect y="13.33" width="60" height="13.34" fill="#FFFFFF" />
      <rect y="26.66" width="60" height="13.34" fill="#0072C6" />
    </svg>
  );
}

/** Coat of arms of Sierra Leone (Wikimedia Commons, CC BY-SA 3.0: credited in the footer). */
export const COAT_OF_ARMS_SRC = "/images/coat-of-arms.webp";
