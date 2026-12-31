import {
  CarFront,
  IndianRupee,
  Leaf,
  MapPin,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from './config/cafeConfig';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { MenuSection } from './components/MenuSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const HIGHLIGHTS = [
  {
    title: '100% Vegetarian',
    description: 'Pure vegetarian coffee shop offerings for dine-in and takeaway.',
    Icon: Leaf,
  },
  {
    title: '₹1–₹200 Range',
    description: 'Approachable per-person pricing for daily coffee stops.',
    Icon: IndianRupee,
  },
  {
    title: '4.9 / 5 Rated',
    description: 'Rated across 83 verified Google reviews in Ravet.',
    Icon: Star,
  },
  {
    title: 'Free Parking',
    description: 'Convenient complimentary parking right near the café.',
    Icon: CarFront,
  },
];

export default function App() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div id="home" className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar />

      <main className="flex-1">
        {/* 1. Full-bleed Hero Banner matching reference layout & left text stack */}
        <section className="relative w-full overflow-hidden bg-espresso-dark min-h-[470px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
          <img
            src={CAFE_CONFIG.images.heroCoffee}
            alt="Warm espresso latte art pour representative of Farmer and Sons Cafe"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Rich espresso gradient scrim matching reference dark left edge */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A0E07]/90 via-[#24140A]/62 to-[#1A0E07]/15"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="max-w-xl">
              <h1
                className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.06] tracking-tight text-paper"
                style={{ textWrap: 'balance' }}
              >
                Farmer and Sons Cafe
              </h1>

              <p className="mt-4 text-base sm:text-lg text-cream/95 leading-relaxed max-w-[44ch]">
                A 100% vegetarian coffee shop on Prana Resorts Rd, Ravet. Open every day from
                7:30 AM to 10:30 PM for dine-in and takeaway.
              </p>

              {/* Two pill buttons mirroring reference hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-paper text-espresso-dark text-sm sm:text-[15px] font-semibold hover:bg-sand transition-colors whitespace-nowrap shrink-0"
                >
                  WhatsApp Us
                </a>
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-caramel text-white text-sm sm:text-[15px] font-semibold hover:bg-caramel-hover transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Menu
                </a>
              </div>

              <p className="mt-6 text-xs sm:text-sm text-cream/85 tabular-nums">
                Rated {CAFE_CONFIG.rating}/{CAFE_CONFIG.ratingMax} ({CAFE_CONFIG.reviewCount}{' '}
                Google reviews) · {CAFE_CONFIG.priceRange} · {CAFE_CONFIG.parkingNote}
              </p>
            </div>
          </div>
        </section>

        {/* 2. "Our Highlights" 4-column band with flanking horizontal rules & circular amber icons */}
        <section className="bg-cream py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-center gap-5 sm:gap-8 mb-10 sm:mb-12">
              <span className="flex-1 h-px bg-hairline max-w-xs" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink whitespace-nowrap">
                Our Highlights
              </h2>
              <span className="flex-1 h-px bg-hairline max-w-xs" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-hairline">
              {HIGHLIGHTS.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="py-6 sm:py-5 lg:py-2 px-4 sm:px-6 flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-b from-caramel-light to-caramel-dark text-white flex items-center justify-center shadow-sm mb-4">
                    <Icon className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed max-w-[24ch]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Asymmetric Split Band: "Why Choose Us?" + Photo | "Open Daily" Hours Panel */}
        <section id="why-us" className="w-full grid grid-cols-1 lg:grid-cols-2">
          {/* Left half: Deep espresso block + adjacent café photograph */}
          <div className="grid grid-cols-1 sm:grid-cols-2 bg-espresso">
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <h2
                className="font-display text-3xl sm:text-[34px] font-bold leading-tight text-paper"
                style={{ textWrap: 'balance' }}
              >
                Why Choose Us?
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-cream/90 leading-relaxed">
                A 100% vegetarian coffee shop rated {CAFE_CONFIG.rating}/{CAFE_CONFIG.ratingMax}{' '}
                on Google ({CAFE_CONFIG.reviewCount} reviews), offering dine-in, takeaway, and free
                parking in Ravet.
              </p>
              <div className="mt-7">
                <a
                  href={CAFE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-cream text-espresso-dark text-sm font-semibold hover:bg-sand transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  Call Now
                </a>
              </div>
            </div>

            <div className="min-h-[260px] sm:min-h-[320px] lg:min-h-[340px]">
              <SafeImage
                src={CAFE_CONFIG.images.cafeInterior}
                alt="Warm café interior representative of Farmer and Sons Cafe in Ravet"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right half: Warm sand beige operating hours panel with corner curved arc */}
          <div className="relative overflow-hidden bg-latte p-10 sm:p-12 lg:p-14 flex flex-col items-center justify-center text-center">
            {/* Subtle thin curved line flourish matching top-right corner of reference */}
            <svg
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -top-4 -right-4 w-28 h-28 sm:w-36 sm:h-36 text-espresso-dark/55"
              aria-hidden="true"
            >
              <path
                d="M12 10C65 18 102 55 110 108"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="text-base sm:text-lg font-medium text-ink">Operating Hours Every Day</p>
            <p className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink tabular-nums">
              {CAFE_CONFIG.hoursShort}
            </p>
            <div className="my-4 w-64 max-w-full h-px bg-espresso-dark/20" aria-hidden="true" />
            <p className="text-sm sm:text-base text-muted">
              {CAFE_CONFIG.services} · {CAFE_CONFIG.addressLine1}
            </p>

            <div className="mt-7">
              <a
                href="#location"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-espresso-hover transition-colors whitespace-nowrap shrink-0"
              >
                View Our Location
              </a>
            </div>
          </div>
        </section>

        {/* 4. Editable Menu Showcase Band matching reference "Good Things, Everyday / Visit Us TODAY" */}
        <MenuSection />

        {/* 5. Full-bleed Verified Google Rating Banner (no fake testimonials!) */}
        <section className="relative w-full overflow-hidden bg-espresso-dark min-h-[260px] sm:min-h-[300px] flex items-center">
          <img
            src={CAFE_CONFIG.images.tableSpread}
            alt="Representative café table spread"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A0E07]/92 via-[#24140A]/74 to-[#1A0E07]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
            <div className="max-w-lg">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-paper">
                Verified Google Rating
              </h2>

              <div className="mt-3 flex items-center gap-3">
                <span className="font-display text-4xl sm:text-5xl font-bold text-paper tabular-nums">
                  {CAFE_CONFIG.rating}/{CAFE_CONFIG.ratingMax}
                </span>
                <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-[#D9822B] text-[#D9822B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm sm:text-base text-cream/90 leading-relaxed">
                Based on {CAFE_CONFIG.reviewCount} Google reviews for {CAFE_CONFIG.name} on Prana
                Resorts Rd, Ravet.
              </p>

              <a
                href={CAFE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-sand underline underline-offset-4 hover:text-paper transition-colors"
              >
                See listing &amp; reviews on Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* 6. 3-Column Trust Strip matching reference (circular photo + 2 circular icons + hairline dividers) */}
        <section className="bg-cream py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline">
              <div className="py-5 md:py-2 md:pr-8 flex items-center justify-center md:justify-start gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-hairline bg-sand">
                  <SafeImage
                    src={CAFE_CONFIG.images.heroCoffee}
                    alt="Coffee cup representative thumbnail"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {CAFE_CONFIG.category}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">{CAFE_CONFIG.dietaryNote} offerings</p>
                </div>
              </div>

              <div className="py-5 md:py-2 md:px-8 flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-sand/80 text-espresso-dark flex items-center justify-center shrink-0 border border-hairline/70">
                  <UtensilsCrossed className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {CAFE_CONFIG.services}
                  </h3>
                  <p className="text-xs text-muted mt-0.5 tabular-nums">
                    {CAFE_CONFIG.hoursShort} daily
                  </p>
                </div>
              </div>

              <div className="py-5 md:py-2 md:pl-8 flex items-center justify-center md:justify-end gap-4">
                <div className="w-14 h-14 rounded-full bg-sand/80 text-espresso-dark flex items-center justify-center shrink-0 border border-hairline/70">
                  <MapPin className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {CAFE_CONFIG.addressLine1}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">
                    {CAFE_CONFIG.parkingNote} · {CAFE_CONFIG.priceRange}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Embedded Google Maps, Directions & Direct Contact */}
        <LocationSection />
      </main>

      {/* 8. Deep Espresso Footer Bar */}
      <Footer />

      {/* Persistent Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
