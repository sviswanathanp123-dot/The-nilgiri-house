import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Utensils,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DINING_VENUES,
  DiningVenue,
  GUEST_REVIEWS,
  HOUSE_FAQS,
  PRESS_MENTIONS,
  TRAVEL_DISTANCES,
} from '../data/suites';
import { RippleButton } from './RippleButton';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard3D } from './TiltCard3D';

interface HospitalitySectionsProps {
  defaultDate: string;
}

const TIME_SLOTS = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '4:30 PM (Estate High Tea)',
  '7:30 PM (Early Dinner)',
  '8:30 PM (Candlelight Dinner)',
];

export const HospitalitySections: React.FC<HospitalitySectionsProps> = ({
  defaultDate,
}) => {
  const [tableModalVenue, setTableModalVenue] = useState<DiningVenue | null>(null);
  const [tableDate, setTableDate] = useState(defaultDate);
  const [tableSlot, setTableSlot] = useState(TIME_SLOTS[3]);
  const [tableGuests, setTableGuests] = useState(2);
  const [tableGuestName, setTableGuestName] = useState('');
  const [tableConfirmed, setTableConfirmed] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOUSE_FAQS[0]?.id ?? null);

  const openDiningModal = (venue: DiningVenue) => {
    setTableModalVenue(venue);
    setTableConfirmed(null);
    setTableDate(defaultDate);
    setTableSlot(
      venue.id === 'estate-tea-room' ? TIME_SLOTS[2] : TIME_SLOTS[3]
    );
  };

  const handleConfirmTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableModalVenue) return;
    const name = tableGuestName.trim() || 'Guest';
    setTableConfirmed(
      `Reserved a table for ${tableGuests} at ${tableModalVenue.name} on ${tableDate} at ${tableSlot} under ${name}.`
    );
  };

  return (
    <>
      {/* 5. DINING AT THE NILGIRI HOUSE — Dark Charcoal (#121216) */}
      <section
        id="dining-guide"
        className="bg-[#121216] text-[#F5F2EB] py-20 sm:py-28 border-t border-[#D4AF37]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] mb-3">
                Kitchen & Tea Terrace
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F5F2EB] leading-tight">
                Dining at The Nilgiri House
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#C8C0B2] leading-relaxed">
                Seasonal Nilgiri farm produce, heritage Tamil Nadu recipes, and freshly picked single-estate teas served in serene candlelit pavilions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {DINING_VENUES.map((venue, idx) => (
              <ScrollReveal key={venue.id} delayMs={idx * 90}>
                <TiltCard3D maxTiltDeg={9} className="group">
                  <div
                    className="relative aspect-[16/10] w-full rounded-t-2xl overflow-hidden bg-[#09090B]"
                    style={{ transform: 'translateZ(6px)' }}
                  >
                    <img
                      src={venue.imageUrl}
                      alt={venue.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />
                  </div>

                  <p
                    className="px-6 sm:px-8 -mt-7 relative z-20 text-[11px] uppercase tracking-[0.18em] text-[#F3E5AB]"
                    style={{ transform: 'translateZ(26px)' }}
                  >
                    {venue.locationLabel} · {venue.hours}
                  </p>

                  <div
                    className="p-6 sm:p-8 pt-4 flex-1 flex flex-col justify-between gap-6"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div style={{ transformStyle: 'preserve-3d' }}>
                      <p
                        className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        {venue.cuisine}
                      </p>
                      <h3
                        className="font-display text-3xl font-medium text-[#F5F2EB] mt-1.5"
                        style={{ transform: 'translateZ(36px)' }}
                      >
                        {venue.name}
                      </h3>
                      <p
                        className="mt-3 text-sm text-[#CFC8BA] leading-relaxed"
                        style={{ transform: 'translateZ(22px)' }}
                      >
                        {venue.description}
                      </p>

                      <ul
                        className="mt-5 space-y-2 border-t border-[#D4AF37]/15 pt-4"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        {venue.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#E8E2D5]"
                          >
                            <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ transform: 'translateZ(34px)' }}>
                      <RippleButton
                        variant="primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDiningModal(venue);
                        }}
                        className="w-full sm:w-auto px-6 py-3 text-xs uppercase tracking-[0.15em]"
                      >
                        <Utensils className="w-3.5 h-3.5" />
                        Reserve a Dining Table
                      </RippleButton>
                    </div>
                  </div>
                </TiltCard3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GUEST REVIEWS & EDITORIAL PRESS — Midnight Obsidian (#09090B) */}
      <section className="bg-[#09090B] text-[#F5F2EB] py-20 sm:py-28 border-t border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-3">
                Recent Guest Notes
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F5F2EB] leading-tight">
                Words From Guests Who Stayed
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {GUEST_REVIEWS.map((review, idx) => (
              <ScrollReveal key={review.id} delayMs={idx * 80}>
                <TiltCard3D maxTiltDeg={7}>
                  <div
                    className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div>
                      <Quote
                        className="w-6 h-6 text-[#D4AF37] mb-4"
                        style={{ transform: 'translateZ(26px)' }}
                      />
                      <p
                        className="text-sm sm:text-[15px] text-[#DFD8CA] leading-relaxed"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        “{review.quote}”
                      </p>
                    </div>

                    <div
                      className="border-t border-[#D4AF37]/20 pt-4"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <p className="font-display text-xl text-[#F3E5AB] font-medium">
                        {review.guestName}
                      </p>
                      <p className="text-xs text-[#C8C0B2] mt-0.5">
                        {review.city} · {review.roomStayed}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37] mt-1">
                        {review.stayDate}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </ScrollReveal>
            ))}
          </div>

          {/* Subtle Editorial Press Mentions */}
          <div className="mt-14 pt-10 border-t border-[#D4AF37]/20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRESS_MENTIONS.map((press) => (
              <div key={press.id} className="flex flex-col gap-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  {press.publication} · {press.year}
                </p>
                <p className="font-display text-xl sm:text-2xl text-[#F3E5AB] leading-snug">
                  {press.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION, TRAVEL GUIDE & FAQ — Dark Charcoal (#121216) */}
      <section className="bg-[#121216] text-[#F5F2EB] py-20 sm:py-24 border-t border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Travel Distances & Estate Concierge */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] mb-3">
                Arriving at the Estate
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F5F2EB]">
                Doddabetta Road, Ooty
              </h2>
              <p className="mt-3 text-sm text-[#C8C0B2] leading-relaxed">
                The Nilgiri House, No. 14 Upper Tea Slope, Doddabetta Road, Ooty, The Nilgiris, Tamil Nadu 643002.
              </p>
            </div>

            <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] border border-[#D4AF37]/30 divide-y divide-[#D4AF37]/15">
              {TRAVEL_DISTANCES.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span className="text-[#F5F2EB]">{item.place}</span>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <span className="text-[#F3E5AB] font-medium block">{item.distance}</span>
                    <span className="text-[11px] text-[#A89F91]">{item.driveTime}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="tel:+919842255100"
                className="inline-flex items-center gap-2 rounded-xl bg-[#09090B] border border-[#D4AF37]/40 hover:border-[#F3E5AB] px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#F5F2EB] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                +91 98422 55100
              </a>
              <a
                href="https://wa.me/919842255100"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C8A12E] via-[#D4AF37] to-[#E4C768] hover:to-[#F3E5AB] px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#09090B] font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Collapsible FAQ */}
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F5F2EB] mb-6">
              Before You Travel
            </h2>

            <div className="space-y-3">
              {HOUSE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-[rgba(18,18,22,0.85)] border border-[#D4AF37]/25 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#D4AF37]/[0.04] transition-colors"
                    >
                      <span className="font-medium text-sm sm:text-base text-[#F5F2EB]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-[#C8C0B2] leading-relaxed border-t border-[#D4AF37]/15 pt-3.5">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer — Midnight Obsidian (#09090B) */}
      <footer className="bg-[#09090B] text-[#C8C0B2] border-t border-[#D4AF37]/20 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <p className="font-display text-lg tracking-[0.18em] text-[#F3E5AB] uppercase">
              THE NILGIRI HOUSE
            </p>
            <p className="mt-1 text-[#9E9687]">
              Doddabetta Road, Ooty · The Nilgiris, Tamil Nadu · stay@thenilgirihouse.in
            </p>
          </div>
          <p className="text-[#9E9687]">
            © {new Date().getFullYear()} The Nilgiri House Estate. Direct Guest Reservations.
          </p>
        </div>
      </footer>

      {/* Reserve a Dining Table Modal — Dark Glass + Gold */}
      <AnimatePresence>
        {tableModalVenue && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Reserve a table at ${tableModalVenue.name}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090B]/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              className="w-full max-w-md rounded-2xl bg-[#121216] text-[#F5F2EB] border border-[#D4AF37]/45 p-6 sm:p-7 shadow-[0_28px_72px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#D4AF37]/20 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                    Table Reservation
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#F3E5AB] mt-0.5">
                    {tableModalVenue.name}
                  </h3>
                  <p className="text-xs text-[#C8C0B2] mt-0.5">
                    {tableModalVenue.hours}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close dining modal"
                  onClick={() => setTableModalVenue(null)}
                  className="w-8 h-8 rounded-lg border border-[#D4AF37]/30 flex items-center justify-center text-[#C8C0B2] hover:text-[#F3E5AB] hover:border-[#D4AF37] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {tableConfirmed ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#D4AF37] mx-auto" />
                  <h4 className="font-display text-2xl text-[#F3E5AB]">
                    Table Request Confirmed
                  </h4>
                  <p className="text-sm text-[#DFD8CA] leading-relaxed">
                    {tableConfirmed}
                  </p>
                  <RippleButton
                    variant="primary"
                    onClick={() => setTableModalVenue(null)}
                    className="w-full py-3 text-xs uppercase tracking-[0.15em]"
                  >
                    Done
                  </RippleButton>
                </div>
              ) : (
                <form onSubmit={handleConfirmTable} className="mt-5 space-y-4">
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.15em] text-[#D4AF37] font-medium">
                      Guest Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={tableGuestName}
                      onChange={(e) => setTableGuestName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#787266] focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.15em] text-[#D4AF37] font-medium">
                        Date
                      </span>
                      <input
                        type="date"
                        required
                        min={defaultDate}
                        value={tableDate}
                        onChange={(e) => setTableDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-3 py-2.5 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs uppercase tracking-[0.15em] text-[#D4AF37] font-medium">
                        Guests
                      </span>
                      <select
                        value={tableGuests}
                        onChange={(e) => setTableGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-3 py-2.5 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#D4AF37] font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Preferred Time Slot
                    </span>
                    <select
                      value={tableSlot}
                      onChange={(e) => setTableSlot(e.target.value)}
                      className="mt-1.5 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <RippleButton
                    type="submit"
                    variant="primary"
                    className="w-full py-3.5 text-xs uppercase tracking-[0.15em]"
                  >
                    Confirm Table Request
                  </RippleButton>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
