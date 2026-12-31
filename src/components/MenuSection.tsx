import { useEffect, useState } from 'react';
import { Pencil, RotateCcw, Save, X } from 'lucide-react';
import {
  CAFE_CONFIG,
  DEFAULT_MENU_SLOTS,
  type EditableMenuSlot,
  buildWhatsAppUrl,
} from '../config/cafeConfig';
import { CafeMark } from './CafeMark';
import { SafeImage } from './SafeImage';

const STORAGE_KEY = 'farmer-and-sons-editable-menu-v1';

export function MenuSection() {
  const [slots, setSlots] = useState<EditableMenuSlot[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as EditableMenuSlot[];
        if (Array.isArray(parsed) && parsed.length === 4) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default editable slots
    }
    return DEFAULT_MENU_SLOTS;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<EditableMenuSlot[]>(slots);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(slots);
  }, [slots]);

  const handleFieldChange = (
    index: number,
    field: 'title' | 'subtitle' | 'priceLabel',
    value: string
  ) => {
    setDraft((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = () => {
    setSlots(draft);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    setSlots(DEFAULT_MENU_SLOTS);
    setDraft(DEFAULT_MENU_SLOTS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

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

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-muted">
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-semibold text-caramel hover:underline cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{isEditing ? 'Close Menu Editor' : 'Edit Menu Slots'}</span>
              </button>
              {savedNotice && <span className="text-whatsapp font-medium">Saved locally</span>}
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
              Replace slots using &ldquo;Edit Menu Slots&rdquo; or in{' '}
              <code className="font-medium text-ink">src/config/cafeConfig.ts</code>.
            </p>
          </div>
        </div>

        {/* Optional Owner-Editable Menu Drawer */}
        {isEditing && (
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-paper border border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Customize Menu Showcase Slots
                </h3>
                <p className="text-sm text-muted mt-0.5">
                  Changes preview immediately and save to your browser. Update{' '}
                  <code className="text-ink font-medium">DEFAULT_MENU_SLOTS</code> in{' '}
                  <code className="text-ink font-medium">src/config/cafeConfig.ts</code> to
                  publish permanently.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                aria-label="Close editor"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-hairline text-ink hover:bg-cream transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {draft.map((slot, index) => (
                <div key={slot.id} className="space-y-2.5">
                  <p className="text-xs font-semibold text-caramel">Slot {index + 1}</p>
                  <input
                    type="text"
                    value={slot.title}
                    onChange={(e) => handleFieldChange(index, 'title', e.target.value)}
                    placeholder="Item or category name"
                    aria-label={`Slot ${index + 1} title`}
                    className="w-full px-3 py-2 rounded-lg border border-hairline bg-cream/60 text-sm text-ink focus:border-caramel"
                  />
                  <input
                    type="text"
                    value={slot.subtitle}
                    onChange={(e) => handleFieldChange(index, 'subtitle', e.target.value)}
                    placeholder="Short description or price"
                    aria-label={`Slot ${index + 1} subtitle`}
                    className="w-full px-3 py-2 rounded-lg border border-hairline bg-cream/60 text-sm text-ink focus:border-caramel"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-espresso-hover transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Save Preview</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-hairline text-ink text-sm font-medium hover:bg-cream transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
