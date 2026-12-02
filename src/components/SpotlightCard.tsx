'use client';

import type { MouseEvent, ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(217, 155, 82, 0.14), rgba(234, 182, 118, 0.04) 45%, transparent 80%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      className={`group steel-surface print-avoid-break relative overflow-hidden rounded-lg border border-white/10 transition-colors hover:border-[var(--copper)]/45 print:border-[#CCCCCC] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute -inset-px rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
