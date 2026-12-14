import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

interface GlobalLiquidWave {
  id: number;
  x: number;
  y: number;
}

export const GlobalInteractionEffects: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [waves, setWaves] = useState<GlobalLiquidWave[]>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number; visible: boolean }>({
    x: -300,
    y: -300,
    visible: false,
  });

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const id = Date.now() + Math.random();
      setWaves((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setWaves((prev) => prev.filter((wave) => wave.id !== id));
      }, 780);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      setPointer({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handlePointerLeave = () => {
      setPointer((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Top Champagne Gold Scroll Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left bg-gradient-to-r from-[#9E7B23] via-[#D4AF37] to-[#F3E5AB] pointer-events-none"
      />

      {/* Subtle Desktop Gold Cursor Aura */}
      {!prefersReducedMotion && pointer.visible && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 w-80 h-80 rounded-full pointer-events-none z-[55] transition-opacity duration-300"
          style={{
            transform: `translate3d(${pointer.x - 160}px, ${pointer.y - 160}px, 0)`,
            background:
              'radial-gradient(circle, rgba(212,175,55,0.13) 0%, rgba(243,229,171,0.04) 44%, rgba(212,175,55,0) 72%)',
          }}
        />
      )}

      {/* Tactile Liquid Gold Touch Ripple Waves on Every Tap/Click */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[65] overflow-hidden">
        {waves.map((wave) => (
          <React.Fragment key={wave.id}>
            <span
              className="absolute rounded-full border border-[#D4AF37]/60 animate-global-liquid"
              style={{
                left: wave.x,
                top: wave.y,
                width: 124,
                height: 124,
                boxShadow: '0 0 22px rgba(212, 175, 55, 0.28)',
                background:
                  'radial-gradient(circle, rgba(243,229,171,0.18) 0%, rgba(212,175,55,0.06) 46%, rgba(212,175,55,0) 70%)',
              }}
            />
            <span
              className="absolute rounded-full border border-[#F3E5AB]/50 animate-water-ripple-echo"
              style={{
                left: wave.x,
                top: wave.y,
                width: 76,
                height: 76,
              }}
            />
          </React.Fragment>
        ))}
      </div>
    </>
  );
};
