import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../config/cafeConfig';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_CONFIG.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="location" className="bg-latte py-16 sm:py-20 border-t border-hairline/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Responsive Google Maps embed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="w-full flex-1 min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-hairline bg-cream">
              <iframe
                title="Google Maps location for Farmer and Sons Cafe, Prana Resorts Rd, Ravet"
                src={CAFE_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span>{CAFE_CONFIG.distinctNote}</span>
              <a
                href={CAFE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-espresso-dark hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Direct Location & Contact details */}
          <div id="contact" className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink"
                style={{ textWrap: 'balance' }}
              >
                Find &amp; Contact Us
              </h2>
              <p className="text-[15px] text-muted leading-relaxed">
                Visit <strong className="font-semibold text-ink">{CAFE_CONFIG.name}</strong> along
                Prana Resorts Rd in Ravet. {CAFE_CONFIG.parkingNote} · {CAFE_CONFIG.services}.
              </p>
            </div>

            <div className="divide-y divide-hairline/80 border-t border-b border-hairline/80">
              <div className="py-4 flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-caramel-dark mt-0.5 shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-ink">{CAFE_CONFIG.name}</p>
                  <p className="text-sm text-muted leading-relaxed">
                    {CAFE_CONFIG.addressLine1}, {CAFE_CONFIG.addressLine2}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-caramel-dark hover:underline cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-whatsapp" aria-hidden="true" />
                        <span className="text-whatsapp">Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-caramel-dark mt-0.5 shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-ink">Phone &amp; WhatsApp</p>
                  <a
                    href={CAFE_CONFIG.phoneHref}
                    className="text-sm text-ink hover:text-caramel font-medium tabular-nums"
                  >
                    {CAFE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-xs text-muted mt-0.5">{CAFE_CONFIG.hoursDetail}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Instagram
                  className="w-5 h-5 text-caramel-dark mt-0.5 shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-ink">Instagram</p>
                  {CAFE_CONFIG.instagramUrl ? (
                    <a
                      href={CAFE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-caramel-dark hover:underline"
                    >
                      Follow {CAFE_CONFIG.instagramHandle ?? 'on Instagram'}
                    </a>
                  ) : (
                    <p className="text-xs text-muted leading-relaxed">
                      Official Instagram handle not yet verified. Add your verified URL in{' '}
                      <code className="font-medium text-ink">src/config/cafeConfig.ts</code> to
                      activate this link.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Reference-style pill action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CAFE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-espresso-hover transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-caramel text-white text-sm font-semibold hover:bg-caramel-hover transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={CAFE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-espresso text-espresso-dark text-sm font-semibold hover:bg-cream/50 transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
