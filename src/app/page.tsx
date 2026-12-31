'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';

// Lazy-load below-the-fold sections so the Hero renders immediately
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const SkillsSection = dynamic(() => import('@/components/sections/SkillsSection'));
const ProjectsSection = dynamic(() => import('@/components/sections/ProjectsSection'));
const ExperienceSection = dynamic(() => import('@/components/sections/ExperienceSection'));
const ResumeSection = dynamic(() => import('@/components/sections/ResumeSection'));
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'));
const Footer = dynamic(() => import('@/components/layout/Footer'));

// Lazy-load interactive overlays on the client
const CommandPalette = dynamic(() => import('@/components/layout/CommandPalette'), { ssr: false });
const AiAssistantWidget = dynamic(() => import('@/components/assistant/AiAssistantWidget'), { ssr: false });

export default function HomePage() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [initialAIPrompt, setInitialAIPrompt] = useState<string | undefined>(undefined);

  const handleOpenAI = (prompt?: string) => {
    if (prompt) setInitialAIPrompt(prompt);
    setIsAIOpen(true);
  };

  return (
    <main className="flex-1 flex flex-col w-full min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenAI={() => handleOpenAI()}
      />

      {/* Above-the-fold Hero */}
      <HeroSection onOpenAI={() => handleOpenAI()} />

      {/* Below-the-fold Sections */}
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ResumeSection />
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Global Modals & Interactive Overlays */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenAI={(prompt) => handleOpenAI(prompt)}
      />

      <AiAssistantWidget
        isOpen={isAIOpen}
        setIsOpen={setIsAIOpen}
        initialPrompt={initialAIPrompt}
      />
    </main>
  );
}
