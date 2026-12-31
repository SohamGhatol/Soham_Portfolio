'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Menu,
  X,
  FileText,
  User,
  Code2,
  FolderCode,
  GraduationCap,
  Mail,
  Home,
} from 'lucide-react';

import { personalInfo } from '@/data/portfolioData';
import ThemeToggle from './ThemeToggle';
import Button from '../ui/Button';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenAI: () => void;
}

const navLinks = [
  { href: '#home', label: 'Home', icon: Home },
  { href: '#about', label: 'About', icon: User },
  { href: '#skills', label: 'Skills', icon: Code2 },
  { href: '#projects', label: 'Projects', icon: FolderCode },
  { href: '#experience', label: 'Experience', icon: GraduationCap },
  { href: '#resume', label: 'Resume', icon: FileText },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export default function Navbar({ onOpenCommand, onOpenAI }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const heading = target.querySelector('h2');
      const anchor = heading?.parentElement || target;
      const top = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - 72);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'py-3 bg-background border-b border-border'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Signature */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center group text-left min-h-[40px]"
            aria-label="Back to top"
          >
            <span className="font-heading font-bold text-sm sm:text-base text-foreground tracking-[0.06em] uppercase group-hover:text-primary transition-colors">
              SOHAM GHATOL
            </span>
          </button>

          {/* Desktop Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 border-b border-transparent"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-150 ${
                    isActive
                      ? 'text-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-primary"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* AI Assistant Quick Trigger */}
            <button
              onClick={onOpenAI}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary text-primary transition-colors"
              title="Open AI Portfolio Assistant"
              aria-label="Open AI Assistant"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface text-foreground hover:border-primary transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden border-b border-border bg-surface px-4 sm:px-6 py-4 space-y-3"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`flex items-center justify-between py-3 px-2 text-sm font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-foreground/85 hover:text-foreground'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </button>
                );
              })}
            </nav>

            <div className="pt-2">
              <Button
                variant="primary"
                size="sm"
                className="w-full justify-center"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAI();
                }}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Ask AI Assistant
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
