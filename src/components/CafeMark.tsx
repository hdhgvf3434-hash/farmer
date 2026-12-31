import { CAFE_CONFIG } from '../config/cafeConfig';

interface CafeMarkProps {
  className?: string;
}

/**
 * Renders the official café logo once configured in CAFE_CONFIG.logoUrl.
 * Otherwise renders a minimal placeholder steaming cup mark matching the reference header style.
 */
export function CafeMark({ className = 'w-7 h-7' }: CafeMarkProps) {
  if (CAFE_CONFIG.logoUrl) {
    return (
      <img
        src={CAFE_CONFIG.logoUrl}
        alt={`${CAFE_CONFIG.name} logo`}
        referrerPolicy="no-referrer"
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <path
        d="M12.5 9.5C12.5 7.8 14 7.5 14 5.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17.5 9.5C17.5 7.8 19 7.5 19 5.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M7 13H22.5V19.5C22.5 23.09 19.59 26 16 26H13.5C9.91 26 7 23.09 7 19.5V13Z"
        fill="currentColor"
      />
      <path
        d="M22.5 15H24.2C25.86 15 27.2 16.34 27.2 18C27.2 19.66 25.86 21 24.2 21H22.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6.5 27.5H23"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
