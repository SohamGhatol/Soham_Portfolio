'use client';

import React, { useEffect, useRef } from 'react';

export default function MouseSpotlight() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId: number | null = null;
    let latestX = -500;
    let latestY = -500;

    const updatePosition = () => {
      rafId = null;
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(650px circle at ${latestX}px ${latestY}px, rgba(194, 122, 69, 0.12), rgba(36, 40, 44, 0.08), transparent 75%)`;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (overlayRef.current && overlayRef.current.style.opacity !== '1') {
        overlayRef.current.style.opacity = '1';
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseLeave = () => {
      if (overlayRef.current) {
        overlayRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      aria-hidden="true"
    >
      <div ref={glowRef} className="absolute -inset-px opacity-70" />
    </div>
  );
}
