'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const floatVariants = [
  { y: [0, -10, 0], duration: 4.2, delay: 0 },
  { y: [0, 10, 0], duration: 4.8, delay: 0.3 },
  { y: [0, -8, 0], duration: 5.2, delay: 0.6 },
  { y: [0, -9, 0], duration: 4.5, delay: 0.2 },
  { y: [0, 11, 0], duration: 5.0, delay: 0.5 },
  { y: [0, -8, 0], duration: 4.6, delay: 0.7 },
];

export default function HeroProfileVisual() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[410px] aspect-square flex items-center justify-center select-none py-2">
      {/* Orbit ring decorations */}
      <div className="absolute inset-0 rounded-full border border-dashed border-border/70 pointer-events-none" />
      <div className="absolute inset-6 rounded-full border border-dashed border-border/60 pointer-events-none" />

      {/* Center Circular Portrait Frame */}
      <div className="relative w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] lg:w-[320px] lg:h-[320px] rounded-full p-[2.5px] border border-primary/50 z-10 flex items-center justify-center">
        {/* Inner circle mask */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-surface ring-1 ring-border">
          {/* Shimmer loading skeleton */}
          <AnimatePresence>
            {!imageLoaded && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-r from-[#111315] via-[#1A1D20] to-[#111315] animate-pulse flex items-center justify-center z-20"
              >
                <div className="w-12 h-12 rounded-full border-2 border-[#FF6B00] border-t-transparent animate-spin" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* High-Resolution Portrait */}
          <Image
            src="/profile.jpg"
            alt="Soham Nilesh Ghatol - AI & Data Science Engineer & Full-Stack Developer"
            fill
            priority
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 370px"
            onLoad={() => setImageLoaded(true)}
            className={`object-cover object-center transition-all duration-700 ease-out ${imageLoaded ? 'opacity-100 scale-100 filter-none' : 'opacity-0 scale-95 blur-sm'
              }`}
          />
        </div>
      </div>

      {/* 1. TOP-LEFT: React */}
      <motion.div
        animate={{ y: floatVariants[0].y }}
        transition={{ duration: floatVariants[0].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[0].delay }}
        whileHover={{ scale: 1.15, rotate: 10 }}
        className="absolute left-5 sm:left-4 top-4 sm:top-5 z-20 group cursor-pointer"
        title="React"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#00D8FF]/50 shadow-sm transition-colors duration-150">
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-6 h-6 text-[#00D8FF] group-hover:rotate-45 transition-transform duration-500" fill="currentColor">
            <circle cx="0" cy="0" r="2.05" />
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* 2. UPPER-MID-LEFT: FastAPI */}
      <motion.div
        animate={{ y: floatVariants[1].y }}
        transition={{ duration: floatVariants[1].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[1].delay }}
        whileHover={{ scale: 1.15, rotate: -10 }}
        className="absolute -left-1 sm:-left-2 top-[34%] -translate-y-1/2 z-20 group cursor-pointer"
        title="FastAPI & REST APIs"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#009688]/50 shadow-sm transition-colors duration-150">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#009688] group-hover:scale-110 transition-transform" fill="currentColor">
            <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.627 0 12-5.373 12-12 0-6.625-5.373-12-12-12zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z" />
          </svg>
        </div>
      </motion.div>

      {/* 3. LOWER-MID-LEFT: C++ */}
      <motion.div
        animate={{ y: floatVariants[2].y }}
        transition={{ duration: floatVariants[2].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[2].delay }}
        whileHover={{ scale: 1.15, rotate: 10 }}
        className="absolute -left-1 sm:-left-2 top-[60%] -translate-y-1/2 z-20 group cursor-pointer"
        title="C++ & Data Structures"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#00599C]/60 shadow-sm transition-colors duration-150">
          <div className="w-7 h-7 bg-[#00599C] rounded-lg flex items-center justify-center font-sans font-black text-[10px] text-white leading-none select-none">
            C++
          </div>
        </div>
      </motion.div>

      {/* 4. BOTTOM-LEFT: SQL */}
      <motion.div
        animate={{ y: floatVariants[0].y }}
        transition={{ duration: floatVariants[0].duration, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        whileHover={{ scale: 1.15, rotate: -8 }}
        className="absolute left-5 sm:left-4 bottom-4 sm:bottom-5 z-20 group cursor-pointer"
        title="SQL (PostgreSQL & MySQL)"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#F59E0B]/60 shadow-sm transition-colors duration-150">
          <div className="flex flex-col items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F59E0B]" fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="12" cy="5" rx="8" ry="3" />
              <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
              <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
            </svg>
            <span className="text-[8px] font-mono font-bold text-amber-600 dark:text-[#F59E0B] leading-none mt-0.5">SQL</span>
          </div>
        </div>
      </motion.div>

      {/* 5. TOP-RIGHT: Python */}
      <motion.div
        animate={{ y: floatVariants[3].y }}
        transition={{ duration: floatVariants[3].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[3].delay }}
        whileHover={{ scale: 1.15, rotate: -10 }}
        className="absolute right-5 sm:right-4 top-4 sm:top-5 z-20 group cursor-pointer"
        title="Python"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#387EB8]/50 shadow-sm transition-colors duration-150">
          <svg viewBox="0 0 24 24" className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor">
            <path d="M11.91 2C6.83 2 7.15 4.21 7.15 4.21L7.16 6.5h4.84v.69H5.17S2 6.84 2 11.94c0 5.11 2.76 4.93 2.76 4.93h1.65v-2.32s-.09-2.76 2.72-2.76h4.69s2.63.04 2.63-2.55V4.64S16.99 2 11.91 2zm-2.58 1.48a.93.93 0 1 1 0 1.86.93.93 0 0 1 0-1.86z" fill="#387EB8" />
            <path d="M12.09 22c5.08 0 4.76-2.21 4.76-2.21l-.01-2.29H12v-.69h6.83s3.17.35 3.17-4.75c0-5.11-2.76-4.93-2.76-4.93h-1.65v2.32s.09 2.76-2.72 2.76H10.18s-2.63-.04-2.63 2.55v4.59s-.55 2.66 4.54 2.66zm2.58-1.48a.93.93 0 1 1 0-1.86.93.93 0 0 1 0 1.86z" fill="#FFE052" />
          </svg>
        </div>
      </motion.div>

      {/* 6. UPPER-MID-RIGHT: LangChain */}
      <motion.div
        animate={{ y: floatVariants[4].y }}
        transition={{ duration: floatVariants[4].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[4].delay }}
        whileHover={{ scale: 1.15, rotate: 10 }}
        className="absolute -right-1 sm:-right-2 top-[34%] -translate-y-1/2 z-20 group cursor-pointer"
        title="LangChain & AI Workflows"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#3EA27A]/60 shadow-sm transition-colors duration-150">
          <div className="flex flex-col items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3EA27A]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <span className="text-[7px] font-mono font-bold text-emerald-700 dark:text-[#3EA27A] leading-none mt-0.5">CHAIN</span>
          </div>
        </div>
      </motion.div>

      {/* 7. LOWER-MID-RIGHT: NoSQL */}
      <motion.div
        animate={{ y: floatVariants[5].y }}
        transition={{ duration: floatVariants[5].duration, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        whileHover={{ scale: 1.15, rotate: -10 }}
        className="absolute -right-1 sm:-right-2 top-[60%] -translate-y-1/2 z-20 group cursor-pointer"
        title="NoSQL (Redis & Document Stores)"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#10B981]/60 shadow-sm transition-colors duration-150">
          <div className="px-1.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-600/30 dark:border-[#10B981]/40 font-mono font-bold text-[9px] text-emerald-700 dark:text-[#10B981] leading-none select-none">
            NoSQL
          </div>
        </div>
      </motion.div>

      {/* 8. BOTTOM-RIGHT: Docker */}
      <motion.div
        animate={{ y: floatVariants[5].y }}
        transition={{ duration: floatVariants[5].duration, repeat: Infinity, ease: 'easeInOut', delay: floatVariants[5].delay }}
        whileHover={{ scale: 1.15, rotate: -10 }}
        className="absolute right-5 sm:right-4 bottom-4 sm:bottom-5 z-20 group cursor-pointer"
        title="Docker"
      >
        <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface dark:bg-[#0D1117] border border-border dark:border-white/10 group-hover:border-[#2496ED]/50 shadow-sm transition-colors duration-150">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#2496ED] group-hover:scale-110 transition-transform" fill="currentColor">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
