import React from 'react';
import { Check, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { formatInr, RoomType } from '../data/suites';
import { RippleButton } from './RippleButton';
import { TiltCard3D } from './TiltCard3D';

interface TiltSuiteCardProps {
  room: RoomType;
  isSelected: boolean;
  onSelectStay: (room: RoomType) => void;
  onOpen360View: (room: RoomType) => void;
}

export const TiltSuiteCard: React.FC<TiltSuiteCardProps> = ({
  room,
  isSelected,
  onSelectStay,
  onOpen360View,
}) => {
  return (
    <TiltCard3D selected={isSelected} maxTiltDeg={10} className="group">
      {isSelected && (
        <motion.div
          layoutId="selectedStayFrame"
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="pointer-events-none absolute -inset-[1px] rounded-2xl border-2 border-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.28)] z-30"
        />
      )}

      {/* Base Depth Image Layer (Z = 6px) */}
      <div
        className="relative aspect-[16/10] w-full rounded-t-2xl overflow-hidden bg-[#09090B]"
        style={{ transform: 'translateZ(6px)' }}
      >
        <img
          src={room.imageUrl}
          alt={room.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />
      </div>

      {/* Floating Z-Axis Caption Strip */}
      <div
        className="px-6 sm:px-7 -mt-7 relative z-20 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#F3E5AB]"
        style={{ transform: 'translateZ(26px)' }}
      >
        <span className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">{room.wing}</span>
        {isSelected && (
          <span className="inline-flex items-center gap-1.5 text-[#F3E5AB] font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
            Selected
          </span>
        )}
      </div>

      {/* 3D Z-Pop Content Layer */}
      <div
        className="p-6 sm:p-7 pt-4 flex-1 flex flex-col justify-between gap-5"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div style={{ transformStyle: 'preserve-3d' }}>
          <p
            className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37] font-medium tabular-nums"
            style={{ transform: 'translateZ(22px)' }}
          >
            {room.categoryLabel} · {room.sizeSqft.toLocaleString('en-IN')} sq.ft · {room.bedSummary}
          </p>

          {/* Elevated 3D Title & Gold Price Tag */}
          <div
            className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2"
            style={{ transform: 'translateZ(42px)' }}
          >
            <h3 className="font-display text-2xl sm:text-[29px] font-medium text-[#F5F2EB] leading-snug drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]">
              {room.name}
            </h3>
            <p className="text-base sm:text-lg font-semibold text-[#F3E5AB] tabular-nums shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]">
              {formatInr(room.nightlyRateInr)}{' '}
              <span className="text-xs font-normal text-[#B8B0A0]">/ night</span>
            </p>
          </div>

          <p
            className="mt-3 text-sm text-[#CFC8BA] leading-relaxed"
            style={{ transform: 'translateZ(24px)' }}
          >
            {room.summary}
          </p>

          <ul
            className="mt-4 space-y-2 border-t border-[#D4AF37]/15 pt-4"
            style={{ transform: 'translateZ(22px)' }}
          >
            {room.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-[#E8E2D5]"
              >
                <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Elevated 3D Buttons Layer */}
        <div
          className="pt-2 flex flex-wrap sm:flex-nowrap items-center gap-3"
          style={{ transform: 'translateZ(38px)' }}
        >
          <RippleButton
            variant="secondary"
            onClick={(e) => {
              e.stopPropagation();
              onOpen360View(room);
            }}
            className="flex-1 py-3 px-4 text-xs uppercase tracking-[0.14em]"
          >
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            360° Room View
          </RippleButton>

          <RippleButton
            variant="primary"
            onClick={(e) => {
              e.stopPropagation();
              onSelectStay(room);
            }}
            className="flex-1 py-3 px-4 text-xs uppercase tracking-[0.14em]"
          >
            {isSelected ? 'Selected for Stay' : 'Select Stay'}
          </RippleButton>
        </div>
      </div>
    </TiltCard3D>
  );
};
