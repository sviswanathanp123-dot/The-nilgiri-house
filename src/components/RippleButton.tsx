import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  magnetic?: boolean;
  children: React.ReactNode;
}

export const RippleButton: React.FC<RippleButtonProps> = ({
  variant = 'primary',
  magnetic,
  className = '',
  children,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [pull, setPull] = useState({ x: 0, y: 0 });

  const enableMagnetic = (magnetic ?? true) && !prefersReducedMotion;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);

    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 680);

    onPointerDown?.(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (enableMagnetic && e.pointerType !== 'touch' && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const strength = variant === 'primary' ? 4.5 : 2.8;
      setPull({ x: dx * strength, y: dy * (strength * 0.72) });
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (pull.x !== 0 || pull.y !== 0) {
      setPull({ x: 0, y: 0 });
    }
    onPointerLeave?.(e);
  };

  const variantClasses: Record<NonNullable<RippleButtonProps['variant']>, string> = {
    primary:
      'bg-gradient-to-r from-[#C8A12E] via-[#D4AF37] to-[#E4C768] text-[#09090B] font-semibold tracking-wider hover:from-[#D4AF37] hover:to-[#F3E5AB] shadow-[0_10px_30px_rgba(212,175,55,0.22)]',
    secondary:
      'bg-[rgba(18,18,22,0.88)] text-[#F5F2EB] border border-[#D4AF37]/40 hover:border-[#F3E5AB] hover:bg-[#191920]',
    ghost:
      'bg-transparent text-[#F5F2EB] hover:bg-white/5 border border-transparent hover:border-[#D4AF37]/30',
  };

  return (
    <motion.button
      ref={buttonRef}
      animate={prefersReducedMotion ? undefined : { x: pull.x, y: pull.y }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 460, damping: 26 }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden select-none whitespace-nowrap shrink-0 rounded-xl cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2 pointer-events-none">
        {children}
      </span>
      {ripples.map((ripple) => (
        <React.Fragment key={ripple.id}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full animate-water-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
              background:
                variant === 'primary'
                  ? 'radial-gradient(circle, rgba(255,255,255,0.62) 0%, rgba(243,229,171,0.22) 52%, rgba(255,255,255,0) 74%)'
                  : 'radial-gradient(circle, rgba(243,229,171,0.48) 0%, rgba(212,175,55,0.16) 52%, rgba(212,175,55,0) 72%)',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full animate-water-ripple-echo border border-[#F3E5AB]/50"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size * 0.72,
              height: ripple.size * 0.72,
            }}
          />
        </React.Fragment>
      ))}
    </motion.button>
  );
};
