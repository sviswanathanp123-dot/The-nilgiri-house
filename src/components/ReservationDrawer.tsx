import React from 'react';
import { Calendar, MessageCircle, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatInr, ReservationPass } from '../data/suites';
import { RippleButton } from './RippleButton';

interface ReservationDrawerProps {
  isOpen: boolean;
  reservations: ReservationPass[];
  onClose: () => void;
  onViewPass: (pass: ReservationPass) => void;
  onRemoveReservation: (bookingRef: string) => void;
  onPlanAnotherStay: () => void;
}

export const ReservationDrawer: React.FC<ReservationDrawerProps> = ({
  isOpen,
  reservations,
  onClose,
  onViewPass,
  onRemoveReservation,
  onPlanAnotherStay,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your Reserved Stays"
          className="fixed inset-0 z-50 flex justify-end bg-[#09090B]/80 backdrop-blur-sm"
        >
          <div className="flex-1" onClick={onClose} />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="w-full max-w-md bg-[#09090B] text-[#F5F2EB] border-l border-[#D4AF37]/30 h-full flex flex-col shadow-[0_0_65px_rgba(0,0,0,0.8)]"
          >
            <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  The Nilgiri House
                </p>
                <h2 className="font-display text-2xl text-[#F3E5AB]">
                  Your Reserved Stays
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={onClose}
                className="w-9 h-9 rounded-xl border border-[#D4AF37]/30 flex items-center justify-center text-[#BEB8AE] hover:text-[#F3E5AB] hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {reservations.length === 0 ? (
                <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] border border-[#D4AF37]/25 p-6 text-center">
                  <Calendar className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
                  <p className="font-display text-xl text-[#F3E5AB]">
                    No stays confirmed yet
                  </p>
                  <p className="mt-2 text-sm text-[#C8C0B2] leading-relaxed">
                    Select a suite or forest pool villa, check your dates, and confirm to receive your VIP Reservation Pass.
                  </p>
                  <RippleButton
                    variant="primary"
                    onClick={onPlanAnotherStay}
                    className="mt-5 px-5 py-2.5 text-xs uppercase tracking-[0.14em]"
                  >
                    Plan Your Stay
                  </RippleButton>
                </div>
              ) : (
                reservations.map((pass) => {
                  const waText = encodeURIComponent(
                    `Namaskaram The Nilgiri House, regarding booking ${pass.bookingRef} (${pass.roomName}, ${pass.checkIn} to ${pass.checkOut}) for ${pass.guestName}.`
                  );
                  return (
                    <div
                      key={pass.bookingRef}
                      className="rounded-2xl bg-[rgba(18,18,22,0.88)] border border-[#D4AF37]/30 p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] tabular-nums">
                            {pass.bookingRef}
                          </span>
                          <h3 className="font-display text-xl text-[#F3E5AB] mt-0.5">
                            {pass.roomName}
                          </h3>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove reservation ${pass.bookingRef}`}
                          onClick={() => onRemoveReservation(pass.bookingRef)}
                          className="p-1.5 rounded-lg text-[#9E978D] hover:text-[#F3E5AB] hover:bg-white/5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-[#DCD6CB] space-y-1 tabular-nums">
                        <p>
                          {pass.checkIn} → {pass.checkOut} ({pass.nights} nights)
                        </p>
                        <p>
                          Guest: {pass.guestName} · {pass.adults} Adults, {pass.children}{' '}
                          Children
                        </p>
                        <p className="text-sm font-semibold text-[#F3E5AB] pt-1">
                          Total Payable: {formatInr(pass.totalInr)}
                        </p>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        <RippleButton
                          variant="primary"
                          onClick={() => onViewPass(pass)}
                          className="flex-1 py-2 px-3 text-[11px] uppercase tracking-[0.12em]"
                        >
                          Open VIP Pass
                        </RippleButton>
                        <a
                          href={`https://wa.me/919842255100?text=${waText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[#F5F2EB] hover:border-[#F3E5AB] whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-6 border-t border-[#D4AF37]/20">
              <RippleButton
                variant="secondary"
                onClick={onPlanAnotherStay}
                className="w-full py-3 text-xs uppercase tracking-[0.14em]"
              >
                Book Another Suite or Villa
              </RippleButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
