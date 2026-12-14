import React, { useState } from 'react';
import { Calendar, Compass, Users } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { HERO_ESTATE_IMAGE, ROOMS } from '../data/suites';
import { RippleButton } from './RippleButton';

interface HeroBookingBarProps {
  selectedRoomId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  todayISO: string;
  onChangeRoom: (roomId: string) => void;
  onChangeCheckIn: (date: string) => void;
  onChangeCheckOut: (date: string) => void;
  onChangeAdults: (count: number) => void;
  onChangeChildren: (count: number) => void;
  onCheckRates: () => void;
  onExploreStays: () => void;
  onOpenTour: () => void;
}

export const HeroBookingBar: React.FC<HeroBookingBarProps> = ({
  selectedRoomId,
  checkIn,
  checkOut,
  adults,
  children,
  todayISO,
  onChangeRoom,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeAdults,
  onChangeChildren,
  onCheckRates,
  onExploreStays,
  onOpenTour,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({
    tx: 0,
    ty: 0,
    rx: 0,
    ry: 0,
    scale: 1.07,
    glowX: 50,
    glowY: 42,
    active: false,
  });

  const updateFromClient = (clientX: number, clientY: number, rect: DOMRect) => {
    if (prefersReducedMotion || !rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;

    setParallax({
      tx: -nx * 18,
      ty: -ny * 12,
      rx: -ny * 3.2,
      ry: nx * 3.8,
      scale: 1.095,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    });
  };

  const resetParallax = () => {
    setParallax((prev) => ({
      ...prev,
      tx: 0,
      ty: 0,
      rx: 0,
      ry: 0,
      scale: 1.07,
      active: false,
    }));
  };

  return (
    <section
      id="top"
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        updateFromClient(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
      }}
      onPointerLeave={resetParallax}
      onTouchStart={(e) => {
        if (e.touches[0]) {
          updateFromClient(
            e.touches[0].clientX,
            e.touches[0].clientY,
            e.currentTarget.getBoundingClientRect()
          );
        }
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateFromClient(
            e.touches[0].clientX,
            e.touches[0].clientY,
            e.currentTarget.getBoundingClientRect()
          );
        }
      }}
      onTouchEnd={resetParallax}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#09090B] text-[#F5F2EB] pt-24 sm:pt-28 pb-6 sm:pb-8"
    >
      {/* Real Twilight Infinity Pool Resort Photography with 3D Parallax Depth */}
      <div
        aria-hidden="true"
        style={{ perspective: '1200px' }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="w-full h-full will-change-transform"
          style={{
            transform: prefersReducedMotion
              ? 'scale(1.04)'
              : `translate3d(${parallax.tx.toFixed(1)}px, ${parallax.ty.toFixed(
                  1
                )}px, 0) rotateX(${parallax.rx.toFixed(2)}deg) rotateY(${parallax.ry.toFixed(
                  2
                )}deg) scale(${parallax.scale})`,
            transition: parallax.active
              ? 'transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)'
              : 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src={HERO_ESTATE_IMAGE}
            alt="Twilight architectural view of The Nilgiri House infinity pool estate set among misty mountains in Ooty"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Rich Midnight Obsidian Vignette for High-Contrast Gold Typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/78 via-[#09090B]/42 to-[#09090B]/94" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/35 to-transparent" />

        {/* Interactive Golden Spotlight Glow Following Cursor & Touch */}
        {!prefersReducedMotion && (
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: parallax.active ? 1 : 0.45,
              background: `radial-gradient(circle 480px at ${parallax.glowX}% ${parallax.glowY}%, rgba(243, 229, 171, 0.16), rgba(212, 175, 55, 0.08) 38%, transparent 72%)`,
            }}
          />
        )}
      </div>

      {/* Editorial Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-8 sm:py-12">
        <div className="max-w-2xl">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
            Doddabetta Road · Ooty, Tamil Nadu
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.02em] leading-[1.03] text-[#F3E5AB] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
            THE NILGIRI HOUSE
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#E6E0D4] leading-relaxed max-w-xl font-light drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]">
            A quiet fourteen-suite heritage estate set among misty tea slopes above Ooty, with heated infinity pools, private verandas, and round-the-clock hospitality.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <RippleButton
              variant="primary"
              onClick={onExploreStays}
              className="px-6 py-3.5 text-xs uppercase tracking-[0.16em]"
            >
              Explore Rooms & Villas
            </RippleButton>
            <RippleButton
              variant="secondary"
              onClick={onOpenTour}
              className="px-5 py-3.5 text-xs uppercase tracking-[0.16em]"
            >
              <Compass className="w-4 h-4 text-[#D4AF37]" />
              360° Estate Tour
            </RippleButton>
          </div>
        </div>
      </div>

      {/* Pinned Midnight & Champagne Gold Glass Booking Bar */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 mt-4">
        <div className="rounded-2xl bg-[rgba(18,18,22,0.85)] backdrop-blur-xl border border-[#D4AF37]/35 shadow-[0_24px_64px_rgba(0,0,0,0.75)] p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <label className="lg:col-span-2 flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F3E5AB]">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Check-In
              </span>
              <input
                type="date"
                min={todayISO}
                value={checkIn}
                onChange={(e) => onChangeCheckIn(e.target.value)}
                className="w-full bg-[#09090B]/90 border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
              />
            </label>

            <label className="lg:col-span-2 flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F3E5AB]">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Check-Out
              </span>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => onChangeCheckOut(e.target.value)}
                className="w-full bg-[#09090B]/90 border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#F5F2EB] tabular-nums focus:outline-none"
              />
            </label>

            <div className="lg:col-span-3 flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F3E5AB]">
                <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                Guests
              </span>
              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Adults"
                  value={adults}
                  onChange={(e) => onChangeAdults(Number(e.target.value))}
                  className="w-full bg-[#09090B]/90 border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
                >
                  {[1, 2, 3, 4].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Children under 10"
                  value={children}
                  onChange={(e) => onChangeChildren(Number(e.target.value))}
                  className="w-full bg-[#09090B]/90 border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
                >
                  {[0, 1, 2, 3].map((num) => (
                    <option key={num} value={num}>
                      {num === 0
                        ? 'No Children'
                        : `${num} ${num === 1 ? 'Child' : 'Children'}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="lg:col-span-3 flex flex-col gap-1.5">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#F3E5AB]">
                Select Suite or Villa
              </span>
              <select
                value={selectedRoomId}
                onChange={(e) => onChangeRoom(e.target.value)}
                className="w-full bg-[#09090B]/90 border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none"
              >
                {ROOMS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="lg:col-span-2">
              <RippleButton
                variant="primary"
                onClick={onCheckRates}
                className="w-full py-3 px-4 text-xs uppercase tracking-[0.16em]"
              >
                Check Rates
              </RippleButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
