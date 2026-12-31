import { CAFE_CONFIG, DEFAULT_MENU_SLOTS, buildWhatsAppUrl } from '../config/cafeConfig';
import { CafeMark } from './CafeMark';
import { SafeImage } from './SafeImage';

export function MenuSection() {
  const slots = DEFAULT_MENU_SLOTS;

  return (
    <section id="menu" className="bg-cream py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Exact 2-zone composition from reference: Left editorial block + Right "Visit Us TODAY" 4-square strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-espresso-dark">
              <CafeMark className="w-6 h-6 text-caramel-dark" />
              <span>100% Vegetarian · {CAFE_CONFIG.priceRange}</span>
            </div>

            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Our Menu ~
            </h2>

            <p className="text-[15px] text-muted leading-relaxed">
              Our official printed menu has not been added yet. Reach us on WhatsApp for
              today&apos;s available vegetarian drinks and bites, or populate these editable menu
              slots once the final menu is ready.
            </p>

            {/* Two pill buttons mirroring reference shape & styling */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-espresso text-espresso-dark text-sm font-semibold hover:bg-espresso/5 transition-colors whitespace-nowrap shrink-0"
              >
                Ask on WhatsApp
              </a>

              <a
                href={CAFE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-espresso-hover transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right column: "Visit Us TODAY" + 4 rounded-square photos + thin 4-point star accent */}
          <div className="lg:col-span-8">
            <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink text-center mb-6">
              Visit Us TODAY
            </h3>

            <div className="relative flex items-start gap-4">
              <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {slots.map((slot) => (
                  <article key={slot.id} className="group">
                    <div className="aspect-square w-full rounded-xl overflow-hidden bg-sand shadow-sm">
                      <SafeImage
                        src={slot.image}
                        alt={slot.alt}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-2.5 font-display text-[15px] font-bold text-ink leading-snug">
                      {slot.title}
                    </h4>
                    <p className="text-xs text-muted leading-snug mt-0.5">{slot.subtitle}</p>
                  </article>
                ))}
              </div>

              {/* Minimal 4-point star outline matching reference detail */}
              <svg
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden xl:block w-8 h-8 text-espresso-dark shrink-0 mt-14"
                aria-hidden="true"
              >
                <path
                  d="M18 3C18.8 11.5 24.5 17.2 33 18C24.5 18.8 18.8 24.5 18 33C17.2 24.5 11.5 18.8 3 18C11.5 17.2 17.2 11.5 18 3Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="mt-4 text-xs text-muted text-center sm:text-left">
              Representative photographs shown · No menu items or prices have been invented.
              Replace slots in{' '}
              <code className="font-medium text-ink">src/config/cafeConfig.ts</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
