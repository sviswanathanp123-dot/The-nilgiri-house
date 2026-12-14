import React from 'react';
import { Award, CheckCircle2, Download, MessageCircle, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatInr, OPTIONAL_EXPERIENCES, ReservationPass } from '../data/suites';
import { RippleButton } from './RippleButton';
import { TiltCard3D } from './TiltCard3D';

interface ReservationConfirmationModalProps {
  pass: ReservationPass | null;
  onClose: () => void;
}

export const ReservationConfirmationModal: React.FC<
  ReservationConfirmationModalProps
> = ({ pass, onClose }) => {
  if (!pass) return null;

  const selectedExpNames = OPTIONAL_EXPERIENCES.filter((e) =>
    pass.experienceIds.includes(e.id)
  );

  const buildPassText = () => {
    const lines = [
      'THE NILGIRI HOUSE — VIP RESERVATION PASS',
      'Doddabetta Road, Ooty, Tamil Nadu 643002',
      '-------------------------------------------',
      `Booking Reference : ${pass.bookingRef}`,
      `Guest Name        : ${pass.guestName}`,
      `Mobile            : ${pass.guestPhone}`,
      `Email             : ${pass.guestEmail}`,
      `Suite / Villa     : ${pass.roomName} (${pass.roomWing})`,
      `Check-In          : ${pass.checkIn} (from 2:00 PM)`,
      `Check-Out         : ${pass.checkOut} (until 11:00 AM)`,
      `Duration          : ${pass.nights} Night(s)`,
      `Guests            : ${pass.adults} Adult(s), ${pass.children} Child(ren under 10 free)`,
      selectedExpNames.length > 0
        ? `Experiences       : ${selectedExpNames.map((e) => e.name).join(', ')}`
        : 'Experiences       : None selected',
      pass.mealArrivalNotes
        ? `Meal/Arrival Note : ${pass.mealArrivalNotes}`
        : 'Meal/Arrival Note : Standard Nilgiri breakfast included',
      '-------------------------------------------',
      `Room Subtotal     : ${formatInr(pass.roomSubtotalInr)}`,
      `Experiences       : ${formatInr(pass.experiencesTotalInr)}`,
      ...(pass.extendedStayDiscountInr > 0
        ? [`Extended Stay 10% : -${formatInr(pass.extendedStayDiscountInr)}`]
        : []),
      `GST (12%)         : ${formatInr(pass.gstInr)}`,
      `TOTAL PAYABLE     : ${formatInr(pass.totalInr)}`,
      '-------------------------------------------',
      'Estate Concierge  : +91 98422 55100',
    ];
    return lines.join('\n');
  };

  const handleDownloadPass = () => {
    const blob = new Blob([buildPassText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${pass.bookingRef}-Nilgiri-House-VIP-Pass.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const whatsappMessage = encodeURIComponent(
    `Namaskaram The Nilgiri House Concierge,\n\nI have confirmed my stay (${pass.bookingRef}) for ${pass.roomName} from ${pass.checkIn} to ${pass.checkOut} (${pass.nights} nights).\nGuest: ${pass.guestName} (${pass.adults} Adults, ${pass.children} Children).\nTotal Payable: ${formatInr(pass.totalInr)}.${
      pass.mealArrivalNotes ? `\nNotes: ${pass.mealArrivalNotes}` : ''
    }`
  );

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Confirmed VIP Reservation Pass"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/88 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl my-auto"
        >
          <TiltCard3D maxTiltDeg={11} selected>
            {/* Metallic Gold-Foil Sheen Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden z-10"
            >
              <div className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-[#F3E5AB]/16 to-transparent animate-gold-foil-sweep" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-[#D4AF37]/5" />
            </div>

            <div
              className="relative p-6 sm:p-8 text-[#F5F2EB]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Elevated VIP Header */}
              <div
                className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/30 pb-5"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#F3E5AB] flex items-center justify-center text-[#09090B] shrink-0 shadow-[0_6px_18px_rgba(212,175,55,0.35)]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      VIP Reservation Pass · Confirmed
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#F3E5AB] mt-0.5">
                      THE NILGIRI HOUSE
                    </h3>
                    <p className="text-xs text-[#C8C0B2]">Doddabetta Road · Ooty</p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Close reservation pass"
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl border border-[#D4AF37]/30 flex items-center justify-center text-[#BEB8AE] hover:text-[#F3E5AB] hover:border-[#D4AF37] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Pop-out Gold-Foil Booking ID Strip */}
              <div
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#09090B]/85 border border-[#D4AF37]/45 p-4 tabular-nums shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
                style={{ transform: 'translateZ(34px)' }}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    VIP Booking ID
                  </span>
                  <p className="font-display text-2xl text-[#F3E5AB] font-semibold mt-0.5">
                    {pass.bookingRef}
                  </p>
                </div>
                <div className="sm:text-right">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    Total Payable (Incl. GST)
                  </span>
                  <p className="font-display text-2xl text-[#F3E5AB] font-semibold mt-0.5">
                    {formatInr(pass.totalInr)}
                  </p>
                </div>
              </div>

              {/* Stay Details */}
              <div
                className="mt-5 grid grid-cols-2 gap-y-3.5 gap-x-4 text-sm border-b border-[#D4AF37]/20 pb-5 tabular-nums"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Guest Name</span>
                  <span className="font-medium text-[#F5F2EB]">{pass.guestName}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Suite / Villa</span>
                  <span className="font-medium text-[#F3E5AB]">{pass.roomName}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Check-In</span>
                  <span className="font-medium text-[#F5F2EB]">{pass.checkIn} · 2:00 PM</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Check-Out</span>
                  <span className="font-medium text-[#F5F2EB]">{pass.checkOut} · 11:00 AM</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Guests</span>
                  <span className="font-medium text-[#F5F2EB]">
                    {pass.adults} Adults · {pass.children} Children
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A89F91] block">Contact</span>
                  <span className="font-medium text-[#F5F2EB]">{pass.guestPhone}</span>
                </div>
              </div>

              {/* Itemized Breakdown */}
              <div
                className="mt-4 space-y-2 text-xs text-[#DFD8CA] tabular-nums"
                style={{ transform: 'translateZ(16px)' }}
              >
                <div className="flex justify-between">
                  <span>Room Stay ({pass.nights} nights)</span>
                  <span>{formatInr(pass.roomSubtotalInr)}</span>
                </div>
                {pass.experiencesTotalInr > 0 && (
                  <div className="flex justify-between">
                    <span>
                      Experiences ({selectedExpNames.map((e) => e.name).join(', ')})
                    </span>
                    <span>{formatInr(pass.experiencesTotalInr)}</span>
                  </div>
                )}
                {pass.extendedStayDiscountInr > 0 && (
                  <div className="flex justify-between text-[#F3E5AB]">
                    <span>10% Extended Stay Privilege</span>
                    <span>−{formatInr(pass.extendedStayDiscountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (12%)</span>
                  <span>{formatInr(pass.gstInr)}</span>
                </div>
                {pass.mealArrivalNotes && (
                  <div className="pt-2 border-t border-[#D4AF37]/15 text-[#E5DFD4]">
                    <span className="text-[#D4AF37] block text-[10px] uppercase tracking-[0.16em]">
                      Meal & Arrival Notes
                    </span>
                    {pass.mealArrivalNotes}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div
                className="mt-6 flex flex-wrap items-center gap-3"
                style={{ transform: 'translateZ(32px)' }}
              >
                <RippleButton
                  variant="secondary"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 text-xs uppercase tracking-[0.12em]"
                >
                  <Printer className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Print Pass
                </RippleButton>

                <RippleButton
                  variant="secondary"
                  onClick={handleDownloadPass}
                  className="px-4 py-2.5 text-xs uppercase tracking-[0.12em]"
                >
                  <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Download Pass
                </RippleButton>

                <a
                  href={`https://wa.me/919842255100?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[210px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C8A12E] via-[#D4AF37] to-[#E4C768] hover:to-[#F3E5AB] text-[#09090B] font-semibold px-4 py-2.5 text-xs uppercase tracking-[0.12em] whitespace-nowrap transition-colors shadow-[0_8px_22px_rgba(212,175,55,0.28)]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send to WhatsApp Concierge
                </a>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
