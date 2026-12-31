import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../config/cafeConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-9">
        {/* Main horizontal bar echoing the reference footer layout */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Quiet business identity & address */}
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-bold text-paper">{CAFE_CONFIG.name}</p>
            <p className="text-xs text-cream/80 mt-0.5">
              {CAFE_CONFIG.addressLine1}, {CAFE_CONFIG.addressLine2}
            </p>
          </div>

          {/* Center: White circular icon buttons matching reference footer (only real destinations!) */}
          <div className="flex items-center gap-3">
            <a
              href={CAFE_CONFIG.phoneHref}
              aria-label={`Call ${CAFE_CONFIG.name}`}
              className="w-9 h-9 rounded-full bg-paper text-espresso-dark inline-flex items-center justify-center hover:bg-sand transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${CAFE_CONFIG.name} on WhatsApp`}
              className="w-9 h-9 rounded-full bg-paper text-espresso-dark inline-flex items-center justify-center hover:bg-sand transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={CAFE_CONFIG.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Google Maps location for ${CAFE_CONFIG.name}`}
              className="w-9 h-9 rounded-full bg-paper text-espresso-dark inline-flex items-center justify-center hover:bg-sand transition-colors"
            >
              <MapPin className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
            {CAFE_CONFIG.instagramUrl && (
              <a
                href={CAFE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${CAFE_CONFIG.name} on Instagram`}
                className="w-9 h-9 rounded-full bg-paper text-espresso-dark inline-flex items-center justify-center hover:bg-sand transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Right: Cream + Caramel pill CTAs matching reference footer */}
          <div className="flex items-center gap-3">
            <a
              href={CAFE_CONFIG.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-paper text-espresso-dark text-sm font-semibold hover:bg-sand transition-colors whitespace-nowrap shrink-0"
            >
              Get Directions
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-caramel text-white text-sm font-semibold hover:bg-caramel-hover transition-colors whitespace-nowrap shrink-0"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/70 text-center sm:text-left">
          <p>
            © {currentYear} {CAFE_CONFIG.name} · {CAFE_CONFIG.distinctNote}
          </p>
          <p>Representative photography shown until authentic café images are supplied.</p>
        </div>
      </div>
    </footer>
  );
}
