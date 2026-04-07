'use client';

import { motion } from 'framer-motion';

export function AmbientBg() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Deep base gradient — subtle warm-to-cool shift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, #0a1628 0%, #000 70%)',
        }}
      />

      {/* Primary blue glow — top center, soft and expansive */}
      <motion.div
        className="absolute -top-[30%] left-1/2 -translate-x-1/2 w-[140vw] h-[80vh] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37,99,235,0.12) 0%, rgba(37,99,235,0.04) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 10,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />

      {/* Secondary glow — bottom right, amber warmth */}
      <motion.div
        className="absolute -bottom-[20%] -right-[15%] w-[60vw] h-[50vh] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245,158,11,0.05) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 14,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />

      {/* Subtle grid overlay — refined, barely visible */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Vignette — draws focus to center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 40%, transparent 0%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </div>
  );
}
