import { Navigation, Phone } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../config/cafeConfig';

function OfficialWhatsAppIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.01 3.2C9.04 3.2 3.38 8.85 3.38 15.81c0 2.22.58 4.4 1.69 6.31L3.2 28.8l6.85-1.8a12.63 12.63 0 0 0 5.96 1.51h.01c6.97 0 12.63-5.65 12.63-12.62 0-3.37-1.31-6.54-3.7-8.92a12.56 12.56 0 0 0-8.94-3.77Zm0 23.16h-.01a10.48 10.48 0 0 1-5.34-1.46l-.38-.23-4.06 1.07 1.08-3.96-.25-.4a10.44 10.44 0 0 1-1.6-5.57c0-5.78 4.72-10.48 10.52-10.48 2.8 0 5.44 1.09 7.42 3.07a10.4 10.4 0 0 1 3.08 7.42c0 5.79-4.71 10.54-10.46 10.54Zm5.76-7.87c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.31-.82 1.03-1 1.24-.19.21-.37.23-.69.08-.32-.16-1.33-.49-2.54-1.56-.94-.84-1.57-1.87-1.76-2.19-.18-.31-.02-.48.14-.64.14-.14.32-.37.47-.55.16-.18.21-.32.32-.53.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.33 1.34.52 1.8.67.76.24 1.44.21 1.99.13.61-.09 1.87-.76 2.13-1.5.26-.73.26-1.36.18-1.49-.07-.13-.28-.21-.6-.37Z"
      />
    </svg>
  );
}

function InstagramGradientIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4.25" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Four compact floating action buttons optimized for mobile safe areas and desktop:
 * - Bottom Right: Instagram (small gradient camera) + WhatsApp (official green logo)
 * - Bottom Left: Call (telephone handset icon) + Get Directions (navigation arrow icon)
 */
export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Bottom Left: Call & Get Directions */}
      <div className="fixed left-4 sm:left-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-3">
        <a
          href={CAFE_CONFIG.phoneHref}
          aria-label={`Call ${CAFE_CONFIG.name} at ${CAFE_CONFIG.phoneDisplay}`}
          title="Call"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-espresso hover:bg-espresso-hover text-paper shadow-lg ring-1 ring-white/25 inline-flex items-center justify-center transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
        >
          <Phone className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </a>

        <a
          href={CAFE_CONFIG.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${CAFE_CONFIG.name}`}
          title="Get Directions"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-caramel hover:bg-caramel-hover text-white shadow-lg ring-1 ring-white/25 inline-flex items-center justify-center transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
        >
          <Navigation className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      {/* Bottom Right: Instagram & WhatsApp */}
      <div className="fixed right-4 sm:right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-3">
        <a
          href={CAFE_CONFIG.officialInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow ${CAFE_CONFIG.name} on Instagram`}
          title="Instagram"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white shadow-lg ring-1 ring-white/25 inline-flex items-center justify-center transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
        >
          <InstagramGradientIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${CAFE_CONFIG.name} on WhatsApp`}
          title="WhatsApp"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg ring-1 ring-white/30 inline-flex items-center justify-center transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
        >
          <OfficialWhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        </a>
      </div>
    </>
  );
}
