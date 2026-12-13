import React from 'react';
import { motion } from 'framer-motion';
import ChristmasStar from './ChristmasStar';
import TreeSilhouette from './TreeSilhouette';

// The event is over: a thank-you and a teaser for next year, no registration button or event details.
// The 2026 version is in git history (before this change), to bring back for the next registration.
export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 sm:px-6 pt-24 sm:pt-28 lg:[@media(max-height:920px)]:pt-20 pb-8 overflow-hidden select-none">
      {/* Cinematic Center Radiant Warm Aura (GPU Optimized) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut', delay: 0.2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] rounded-full pointer-events-none -z-10 transform-gpu"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 239, 210, 0.16) 0%, rgba(162, 0, 0, 0.06) 40%, transparent 70%)',
          willChange: 'opacity, transform',
        }}
      />

      {/* Christmas Tree Silhouette Backdrop */}
      <TreeSilhouette />

      {/* Main Center Content Container */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto text-center w-full z-20 my-auto">
        {/* 1. Christmas Star */}
        <div className="mb-2 sm:mb-4 transform-gpu">
          <ChristmasStar />
        </div>

        {/* 2. Logos on a dark green (pine) pill at 95%; the logos have their own white fill, so they stay readable */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-1.5 mb-3 rounded-full bg-emerald-800/95 border border-emerald-300/40 shadow-[0_4px_18px_rgba(0,0,0,0.45)] transform-gpu"
        >
          <img src="/logo-gunadarma.png" alt="Logo Universitas Gunadarma" className="h-9 sm:h-11 w-auto" />
          <img src="/logo-pd.png" alt="Logo Persekutuan Doa Universitas Gunadarma" className="h-9 sm:h-11 w-auto" />
        </motion.div>

        {/* 3. Thank-you: the largest text */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 12,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
            delay: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative px-2 transform-gpu"
          style={{ willChange: 'transform, opacity' }}
        >
          <h1
            className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-wide font-['Cinzel'] leading-tight text-gold-gradient py-1 select-none text-balance"
            style={{
              textShadow:
                '0 0 20px rgba(255, 239, 210, 0.35), 0 0 50px rgba(198, 180, 159, 0.2)',
            }}
          >
            Terima Kasih Atas Partisipasinya
          </h1>

          {/* Underline subtle light bar */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.8 }}
            transition={{ duration: 1.0, delay: 1.5, ease: 'easeOut' }}
            className="h-[1.5px] w-32 sm:w-60 md:w-80 mx-auto mt-2 bg-gradient-to-r from-transparent via-amber-300 to-transparent transform-gpu"
            style={{ willChange: 'transform, opacity' }}
          />
        </motion.div>

        {/* 4. "PERSEKUTUAN DOA" - Smooth Hardware-Accelerated Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.0,
            delay: 1.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-white font-['Cinzel'] mt-2.5 sm:mt-4 lg:[@media(max-height:920px)]:mt-2 px-2 transform-gpu"
          style={{
            textShadow: '0 0 15px rgba(255, 255, 255, 0.35)',
            willChange: 'transform, opacity',
          }}
        >
          PERSEKUTUAN DOA
        </motion.h2>

        {/* 5. "UNIVERSITAS GUNADARMA" - Sophisticated Letter Spacing without relayout */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.0,
            delay: 2.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-[11px] sm:text-xs md:text-sm lg:text-base font-light text-amber-100/90 uppercase font-sans mt-1.5 sm:mt-2 tracking-[0.25em] sm:tracking-[0.35em] px-2 transform-gpu"
          style={{ willChange: 'transform, opacity' }}
        >
          UNIVERSITAS GUNADARMA
        </motion.p>

        {/* 6. Next year */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.4,
            delay: 2.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-7 sm:mt-10 px-4 text-2xl sm:text-3xl md:text-4xl font-['Cormorant_Garamond'] italic font-semibold tracking-wide text-gold-gradient text-gold-glow leading-tight"
        >
          Coming Soon Christmas 2027
        </motion.p>
      </div>
    </section>
  );
}
