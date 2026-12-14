import React, { useMemo, useState } from 'react';
import { Calendar, Check, FileText, Mail, Phone, Sparkles, User, Users } from 'lucide-react';
import {
  calculateNilgiriInvoice,
  formatInr,
  OPTIONAL_EXPERIENCES,
  ReservationPass,
  ROOMS,
  RoomType,
} from '../data/suites';
import { RippleButton } from './RippleButton';

interface RateCalculatorProps {
  selectedRoom: RoomType;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  todayISO: string;
  selectedExperienceIds: string[];
  onSelectRoom: (roomId: string) => void;
  onChangeCheckIn: (date: string) => void;
  onChangeCheckOut: (date: string) => void;
  onChangeAdults: (count: number) => void;
  onChangeChildren: (count: number) => void;
  onToggleExperience: (experienceId: string) => void;
  onConfirmReservation: (pass: ReservationPass) => void;
}

export const RateCalculator: React.FC<RateCalculatorProps> = ({
  selectedRoom,
  checkIn,
  checkOut,
  adults,
  children,
  todayISO,
  selectedExperienceIds,
  onSelectRoom,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeAdults,
  onChangeChildren,
  onToggleExperience,
  onConfirmReservation,
}) => {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('+91 ');
  const [guestEmail, setGuestEmail] = useState('');
  const [mealArrivalNotes, setMealArrivalNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const invoice = useMemo(
    () =>
      calculateNilgiriInvoice({
        room: selectedRoom,
        checkIn,
        checkOut,
        adults,
        children,
        experienceIds: selectedExperienceIds,
      }),
    [selectedRoom, checkIn, checkOut, adults, children, selectedExperienceIds]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const digits = guestPhone.replace(/\D/g, '');
    const trimmedEmail = guestEmail.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name for the reservation pass.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number (+91).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address to receive your pass.');
      return;
    }

    setFormError(null);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `NH-2026-${randomCode}`;

    const pass: ReservationPass = {
      bookingRef,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      roomWing: selectedRoom.wing,
      checkIn,
      checkOut,
      nights: invoice.nights,
      adults,
      children,
      experienceIds: [...selectedExperienceIds],
      roomSubtotalInr: invoice.roomSubtotalInr,
      experiencesTotalInr: invoice.experiencesTotalInr,
      extendedStayDiscountInr: invoice.extendedStayDiscountInr,
      gstInr: invoice.gstInr,
      totalInr: invoice.totalInr,
      guestName: trimmedName,
      guestPhone: guestPhone.trim(),
      guestEmail: trimmedEmail,
      mealArrivalNotes: mealArrivalNotes.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmReservation(pass);
  };

  return (
    <section
      id="rates-booking"
      className="bg-[#09090B] text-[#F5F2EB] py-20 sm:py-28 border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-3">
            Direct Estate Booking & Rate Calculator
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F5F2EB] leading-tight">
            Plan Your Stay & Instant Invoice
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C8C0B2] leading-relaxed">
            Every direct reservation includes morning Nilgiri breakfast, estate Wi-Fi, and our 10% Extended Stay Privilege on stays of three nights or more.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left Column: Stay Planner, Experiences & Guest Details */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Room & Dates */}
            <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] backdrop-blur-md border border-[#D4AF37]/30 p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
              <h3 className="font-display text-2xl font-medium text-[#F3E5AB] mb-5">
                1. Choose Room, Dates & Guests
              </h3>

              <div className="space-y-5">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                    Room or Private Villa
                  </span>
                  <select
                    value={selectedRoom.id}
                    onChange={(e) => onSelectRoom(e.target.value)}
                    className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] font-medium focus:outline-none"
                  >
                    {ROOMS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} — {formatInr(room.nightlyRateInr)} / night ({room.sizeSqft} sq.ft)
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Check-In Date
                    </span>
                    <input
                      type="date"
                      min={todayISO}
                      value={checkIn}
                      onChange={(e) => onChangeCheckIn(e.target.value)}
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Check-Out Date
                    </span>
                    <input
                      type="date"
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => onChangeCheckOut(e.target.value)}
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Adults (Max {selectedRoom.maxAdults})
                    </span>
                    <select
                      value={adults}
                      onChange={(e) => onChangeAdults(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                    >
                      {Array.from({ length: selectedRoom.maxAdults }, (_, idx) => idx + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Adult' : 'Adults'}
                            {num > 2
                              ? ` (+${formatInr(selectedRoom.extraAdultRateInr)}/night)`
                              : ''}
                          </option>
                        )
                      )}
                    </select>
                  </label>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Children (Under 10)
                    </span>
                    <select
                      value={children}
                      onChange={(e) => onChangeChildren(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
                    >
                      {Array.from(
                        { length: selectedRoom.maxChildren + 1 },
                        (_, idx) => idx
                      ).map((num) => (
                        <option key={num} value={num}>
                          {num === 0
                            ? '0 Children'
                            : `${num} ${num === 1 ? 'Child' : 'Children'} (Free)`}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <p className="text-xs text-[#F3E5AB] bg-[#09090B]/80 border border-[#D4AF37]/25 rounded-xl px-4 py-2.5">
                  Children under 10 stay complimentary with breakfast included when sharing existing bedding.
                </p>
              </div>
            </div>

            {/* Step 2: Optional Estate Experiences */}
            <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] backdrop-blur-md border border-[#D4AF37]/30 p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between gap-3 mb-5">
                <h3 className="font-display text-2xl font-medium text-[#F3E5AB]">
                  2. Optional Estate Experiences
                </h3>
                <span className="text-xs text-[#C8C0B2]">Per stay</span>
              </div>

              <div className="space-y-3">
                {OPTIONAL_EXPERIENCES.map((exp) => {
                  const checked = selectedExperienceIds.includes(exp.id);
                  return (
                    <label
                      key={exp.id}
                      className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#09090B]/90 border-[#D4AF37]'
                          : 'bg-[#09090B]/55 border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleExperience(exp.id)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-gradient-to-br from-[#D4AF37] to-[#F3E5AB] border-[#F3E5AB] text-[#09090B]'
                            : 'bg-[#121216] border-[#D4AF37]/45'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[#F5F2EB]">
                            {exp.name}
                          </span>
                          <span className="text-sm font-semibold text-[#F3E5AB] tabular-nums">
                            {formatInr(exp.priceInr)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#C8C0B2] leading-relaxed">
                          {exp.detail}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Guest Details & Meal / Arrival Notes */}
            <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] backdrop-blur-md border border-[#D4AF37]/30 p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
              <h3 className="font-display text-2xl font-medium text-[#F3E5AB] mb-5">
                3. Guest Details & Arrival Notes
              </h3>

              <div className="space-y-4">
                <label className="block">
                  <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                    <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Full Guest Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Ananya Krishnamurthy"
                    className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#787266] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Mobile Number (+91) *
                    </span>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98400 12345"
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] tabular-nums placeholder:text-[#787266] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                      <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="ananya@example.com"
                      className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#787266] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
                    <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Meal & Arrival Notes (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={mealArrivalNotes}
                    onChange={(e) => setMealArrivalNotes(e.target.value)}
                    placeholder="Jain meals preferred, eggless anniversary cake, early check-in at 11:30 AM, or flight arrival details..."
                    className="mt-2 w-full rounded-xl bg-[#09090B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#787266] focus:outline-none resize-none"
                  />
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm text-[#F3E5AB] bg-[#241616] border border-[#D4AF37]/45 rounded-xl px-4 py-2.5"
                  >
                    {formError}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Dark-Gold Glass Invoice Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[rgba(18,18,22,0.88)] backdrop-blur-xl text-[#F5F2EB] border border-[#D4AF37]/45 p-6 sm:p-8 shadow-[0_26px_70px_rgba(0,0,0,0.72)]">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D4AF37]/20">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    Live Stay Invoice
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#F3E5AB] mt-1">
                    {selectedRoom.name}
                  </h3>
                  <p className="text-xs text-[#C8C0B2] mt-1 tabular-nums">
                    {checkIn} → {checkOut} · {invoice.nights}{' '}
                    {invoice.nights === 1 ? 'Night' : 'Nights'}
                  </p>
                </div>
                <img
                  src={selectedRoom.imageUrl}
                  alt={selectedRoom.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-[#D4AF37]/40 shrink-0"
                />
              </div>

              {/* Extended Stay Privilege Callout */}
              <div className="mt-5 rounded-xl bg-[#09090B]/80 border border-[#D4AF37]/30 px-4 py-3 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="text-xs text-[#F3E5AB] leading-relaxed">
                  {invoice.nights >= 3
                    ? '10% Extended Stay Privilege applied automatically for staying 3 nights or longer.'
                    : `Stay ${3 - invoice.nights} more ${
                        3 - invoice.nights === 1 ? 'night' : 'nights'
                      } to unlock our 10% Extended Stay Privilege.`}
                </p>
              </div>

              {/* Line Items */}
              <div className="mt-6 space-y-3 text-sm border-b border-[#D4AF37]/20 pb-5 tabular-nums">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#DCD6CB]">
                    Room Stay ({invoice.nights} × {formatInr(selectedRoom.nightlyRateInr)})
                  </span>
                  <span className="font-medium text-[#F5F2EB]">
                    {formatInr(invoice.baseRoomInr)}
                  </span>
                </div>

                {invoice.extraAdultInr > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#DCD6CB]">
                      Extra Adult ({invoice.extraAdults} × {invoice.nights} nights)
                    </span>
                    <span className="font-medium text-[#F5F2EB]">
                      {formatInr(invoice.extraAdultInr)}
                    </span>
                  </div>
                )}

                {children > 0 && (
                  <div className="flex items-center justify-between gap-4 text-xs text-[#C8C0B2]">
                    <span>
                      {children} {children === 1 ? 'Child' : 'Children'} under 10 years
                    </span>
                    <span className="text-[#F3E5AB]">Complimentary</span>
                  </div>
                )}

                {invoice.selectedExperiences.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between gap-4">
                    <span className="text-[#DCD6CB]">{exp.name}</span>
                    <span className="font-medium text-[#F5F2EB]">
                      {formatInr(exp.priceInr)}
                    </span>
                  </div>
                ))}

                {invoice.extendedStayDiscountInr > 0 && (
                  <div className="flex items-center justify-between gap-4 text-[#F3E5AB]">
                    <span>Extended Stay Privilege (10%)</span>
                    <span>−{formatInr(invoice.extendedStayDiscountInr)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#DCD6CB]">Goods & Services Tax (12% GST)</span>
                  <span className="font-medium text-[#F5F2EB]">
                    {formatInr(invoice.gstInr)}
                  </span>
                </div>
              </div>

              {/* Total Payable */}
              <div className="mt-5 flex items-baseline justify-between gap-4 tabular-nums">
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#C8C0B2]">
                    Total Stay Amount
                  </span>
                  <p className="text-[11px] text-[#A89F91] mt-0.5">
                    Includes all taxes · Pay upon arrival or bank transfer
                  </p>
                </div>
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#F3E5AB]">
                  {formatInr(invoice.totalInr)}
                </span>
              </div>

              <RippleButton
                type="submit"
                variant="primary"
                className="mt-6 w-full py-4 text-xs uppercase tracking-[0.18em]"
              >
                Confirm Reservation
              </RippleButton>

              <p className="mt-3.5 text-center text-[11px] text-[#A89F91]">
                Free cancellation up to 48 hours before arrival · Instant VIP Reservation Pass
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
