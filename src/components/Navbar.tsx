import React, { useEffect, useState } from 'react';
import { RippleButton } from './RippleButton';

interface NavbarProps {
  reservationCount: number;
  onOpenDrawer: () => void;
  onBookStayClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  reservationCount,
  onOpenDrawer,
  onBookStayClick,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090B]/92 backdrop-blur-md border-b border-[#D4AF37]/25 py-3.5 shadow-[0_12px_38px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#09090B]/88 via-[#09090B]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-2xl tracking-[0.18em] text-[#F5F2EB] hover:text-[#F3E5AB] transition-colors font-semibold uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded"
        >
          THE NILGIRI HOUSE
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[12px] tracking-[0.15em] uppercase text-[#DED8CA]"
        >
          <a
            href="#stays"
            className="whitespace-nowrap shrink-0 hover:text-[#F3E5AB] transition-colors py-1"
          >
            Stays
          </a>
          <a
            href="#tour-360"
            className="whitespace-nowrap shrink-0 hover:text-[#F3E5AB] transition-colors py-1"
          >
            360° Tour
          </a>
          <a
            href="#rates-booking"
            className="whitespace-nowrap shrink-0 hover:text-[#F3E5AB] transition-colors py-1"
          >
            Rates & Book
          </a>
          <a
            href="#dining-guide"
            className="whitespace-nowrap shrink-0 hover:text-[#F3E5AB] transition-colors py-1"
          >
            Dining & Guide
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {reservationCount > 0 ? (
            <RippleButton
              variant="primary"
              onClick={onOpenDrawer}
              className="px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em]"
            >
              My Stays ({reservationCount})
            </RippleButton>
          ) : (
            <RippleButton
              variant="primary"
              onClick={onBookStayClick}
              className="px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em]"
            >
              Book Your Stay
            </RippleButton>
          )}
        </div>
      </div>
    </header>
  );
};
