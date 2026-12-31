'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark';
    setTheme(savedTheme);
    applyThemeClass(savedTheme);
  }, []);

  const applyThemeClass = (t: 'dark' | 'light') => {
    if (t === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
    applyThemeClass(nextTheme);
  };

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-xl border border-border bg-surface" />
    );
  }

  return (
    <motion.button
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      onClick={toggleTheme}
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary text-foreground transition-colors"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-copper-400" />
      ) : (
        <Moon className="w-4 h-4 text-copper-600" />
      )}
    </motion.button>
  );
}
