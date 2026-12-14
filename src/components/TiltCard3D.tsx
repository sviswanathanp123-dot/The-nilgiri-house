import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
  selected?: boolean;
  onClick?: () => void;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTiltDeg = 10,
  selected = false,
  onClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isActive, setIsActive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const rotateY = (px - 0.5) * maxTiltDeg * 2;
    const rotateX = (0.5 - py) * maxTiltDeg * 2;

    setTilt({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => {
    setIsActive(false);
    setIsPressed(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const activeScale = isPressed ? 0.97 : isActive ? 1.015 : 1;

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <div
        ref={cardRef}
        onClick={onClick}
        onPointerEnter={() => setIsActive(true)}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch') return;
          setIsActive(true);
          updateTiltFromClient(e.clientX, e.clientY);
        }}
        onPointerDown={() => setIsPressed(true)}
        onPointerUp={() => setIsPressed(false)}
        onPointerLeave={resetTilt}
        onTouchStart={(e) => {
          setIsActive(true);
          setIsPressed(true);
          if (e.touches[0]) {
            updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchMove={(e) => {
          setIsPressed(false);
          if (e.touches[0]) {
            updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={resetTilt}
        onTouchCancel={resetTilt}
        style={{
          transformStyle: 'preserve-3d',
          touchAction: 'pan-y',
          transform: prefersReducedMotion
            ? undefined
            : `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(
                2
              )}deg) scale3d(${activeScale}, ${activeScale}, ${activeScale})`,
          transition: isActive
            ? 'transform 130ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 220ms ease, box-shadow 220ms ease'
            : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease, box-shadow 220ms ease',
        }}
        className={`relative h-full rounded-2xl border transition-colors ${
          selected
            ? 'bg-[rgba(18,18,22,0.94)] border-[#D4AF37] shadow-[0_26px_65px_rgba(0,0,0,0.75),0_0_28px_rgba(212,175,55,0.16)]'
            : 'bg-[rgba(18,18,22,0.85)] border-[#D4AF37]/25 hover:border-[#D4AF37]/75 shadow-[0_18px_48px_rgba(0,0,0,0.62)]'
        } ${className}`}
      >
        {/* Clipped Glare & Subtle Rim Highlight Layer */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden z-10 transition-opacity duration-300"
            style={{ opacity: isActive ? 1 : 0 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle 360px at ${tilt.glareX}% ${tilt.glareY}%, rgba(243, 229, 171, 0.2), rgba(212, 175, 55, 0.08) 38%, transparent 70%)`,
              }}
            />
          </div>
        )}

        {/* Content with true 3D preserve-3d (never overflow-hidden so Z-pop layers float cleanly) */}
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative z-20 h-full flex flex-col"
        >
          {children}
        </div>
      </div>
    </div>
  );
};
