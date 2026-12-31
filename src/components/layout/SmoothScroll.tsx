'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

const BURST_WINDOW_MS = 120;
const HARD_SCROLL_BURST_THRESHOLD = 180;
const HARD_SINGLE_TICK_THRESHOLD = 140;
const SNAP_COOLDOWN_MS = 750;
const TABLET_MIN_WIDTH = 768;
const NAVBAR_CLEARANCE = 76;

function isInsideScrollableChild(target: EventTarget | null): boolean {
  let el = target as HTMLElement | null;
  while (el && el !== document.body) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

function getOrderedSections(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll('main > section, #achievements, #education, main > footer')
  ) as HTMLElement[];
}

function getSectionTop(el: HTMLElement): number {
  if (el.id === 'home') return 0;
  const heading = el.querySelector('h2');
  const headerBlock = heading?.parentElement || el;
  const anchorTop = headerBlock.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, anchorTop - NAVBAR_CLEARANCE);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.4,
    });

    let animationFrameId: number;
    let lastSnapTime = 0;
    let burstDelta = 0;
    let burstStartTime = 0;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    const snapToAdjacentSection = (direction: 1 | -1) => {
      const now = Date.now();
      if (now - lastSnapTime < SNAP_COOLDOWN_MS) return;

      const sections = getOrderedSections();
      if (sections.length === 0) return;

      const currentY = window.scrollY;
      let target: HTMLElement | null = null;

      if (direction > 0) {
        target = sections.find((el) => getSectionTop(el) > currentY + 40) || null;
      } else {
        for (let i = sections.length - 1; i >= 0; i--) {
          if (getSectionTop(sections[i]) < currentY - 40) {
            target = sections[i];
            break;
          }
        }
      }

      if (target) {
        lastSnapTime = now;
        burstDelta = 0;
        lenis.scrollTo(getSectionTop(target), { duration: 0.7, lock: true });
      }
    };

    // Capture-phase wheel handler so hard flicks are intercepted BEFORE Lenis processes them
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < TABLET_MIN_WIDTH) return;
      if (document.body.style.overflow === 'hidden') return;
      if (isInsideScrollableChild(e.target)) return;

      const now = Date.now();

      // Suppress trailing momentum ticks right after a section snap
      if (now - lastSnapTime < SNAP_COOLDOWN_MS) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (now - burstStartTime > BURST_WINDOW_MS || Math.sign(e.deltaY) !== Math.sign(burstDelta)) {
        burstStartTime = now;
        burstDelta = e.deltaY;
      } else {
        burstDelta += e.deltaY;
      }

      const isHardFlick =
        Math.abs(e.deltaY) >= HARD_SINGLE_TICK_THRESHOLD ||
        Math.abs(burstDelta) >= HARD_SCROLL_BURST_THRESHOLD;

      if (isHardFlick) {
        e.preventDefault();
        e.stopPropagation();
        snapToAdjacentSection(e.deltaY > 0 ? 1 : -1);
      }
    };

    // Tablet touch: fast swipe jumps section, gentle drag scrolls normally
    let touchStartY = 0;
    let touchStartTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (window.innerWidth < TABLET_MIN_WIDTH) return;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (window.innerWidth < TABLET_MIN_WIDTH) return;
      if (document.body.style.overflow === 'hidden') return;
      if (isInsideScrollableChild(e.target)) return;

      const dy = touchStartY - e.changedTouches[0].clientY;
      const dt = Date.now() - touchStartTime;

      if (Math.abs(dy) > 130 && dt < 220) {
        snapToAdjacentSection(dy > 0 ? 1 : -1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
