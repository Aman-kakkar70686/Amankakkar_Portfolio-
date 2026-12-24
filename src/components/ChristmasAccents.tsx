interface IconProps {
  className?: string;
}

export function PineTreeIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <polygon points="18,4 9,15 27,15" fill="#0D4A3E" />
      <polygon points="18,11 7,22 29,22" fill="#0D4A3E" />
      <polygon points="18,18 5,29 31,29" fill="#0D4A3E" />
      <rect x="15.5" y="29" width="5" height="4.5" rx="1" fill="#C2410C" />
      <circle cx="18" cy="4" r="1.8" fill="#C2410C" />
    </svg>
  );
}

export function OrnamentIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <line x1="18" y1="2" x2="18" y2="8" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="14.5" y="7.5" width="7" height="3.5" rx="1" fill="#6B7280" />
      <circle cx="18" cy="21" r="10.5" fill="#0D4A3E" />
      <path d="M8.5 19.5 Q18 16 27.5 19.5" stroke="#FAF9F6" strokeWidth="1.6" fill="none" />
      <path d="M9.5 23.5 Q18 20.5 26.5 23.5" stroke="#C2410C" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

export function CandyCaneIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 13 A6 6 0 0 1 24 13 V29"
        stroke="#C2410C"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M12 13 A6 6 0 0 1 24 13 V29"
        stroke="#FAF9F6"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeDasharray="3.5 4.5"
      />
    </svg>
  );
}

export function SnowflakeIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <line x1="14" y1="3" x2="14" y2="25" stroke="#0D4A3E" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="4.5" y1="8.5" x2="23.5" y2="19.5" stroke="#0D4A3E" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="23.5" y1="8.5" x2="4.5" y2="19.5" stroke="#0D4A3E" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="14" cy="14" r="2.2" fill="#C2410C" />
    </svg>
  );
}

export function SantaHatIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M7 23 C9 12, 18 7, 26 11 C28 15, 29 19, 28 23 Z" fill="#C2410C" />
      <rect x="5.5" y="22.5" width="23.5" height="5.5" rx="2.75" fill="#FAF9F6" stroke="#6B7280" strokeWidth="1.2" />
      <circle cx="28" cy="12" r="3" fill="#FAF9F6" stroke="#6B7280" strokeWidth="1.2" />
    </svg>
  );
}
