'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  ChevronDown,
  Github,
  Linkedin,
  Code2,
  Download,
} from 'lucide-react';
import { personalInfo, recruiterFaqs } from '@/data/portfolioData';
import { useToast } from '../ui/Toast';
import { copyToClipboard } from '@/lib/utils';
import Button from '../ui/Button';

export default function ContactSection() {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const clean = (val: string, max: number) =>
      val.replace(/<[^>]*>/g, '').trim().slice(0, max);

    const name = clean(formData.name, 100);
    const email = clean(formData.email, 160);
    const subject = clean(formData.subject, 160);
    const message = clean(formData.message, 2000);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2) {
      showToast('Please enter your name (at least 2 characters).', 'error');
      return;
    }
    if (!email || !emailRegex.test(email)) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }
    if (subject.length < 2) {
      showToast('Please enter a subject.', 'error');
      return;
    }
    if (message.length < 5) {
      showToast('Please enter a message with at least 5 characters.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: formData.website,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        showToast(data?.error || 'Could not send message. Please try again.', 'error');
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Message sent successfully! Soham will get back to you promptly.');

      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '', website: '' });
        setIsSubmitted(false);
      }, 4500);
    } catch {
      setIsSubmitting(false);
      showToast('Network error. Please try again or email directly.', 'error');
    }
  };

  const handleCopy = (text: string, label: string) => {
    copyToClipboard(text);
    showToast(`${label} copied to clipboard!`);
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 z-10 scroll-mt-14 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground tracking-[-0.025em]">
              Get in{' '}
              <span className="text-primary">Touch</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed max-w-xl">
              Open to software engineering internships, backend or full-stack roles, and applied AI collaborations.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href="/Soham_Ghatol_resume%20(1).pdf"
              download="Soham_Ghatol_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-xs font-semibold text-foreground transition-colors"
            >
              <Download className="w-4 h-4 text-primary" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels, Socials & Recruiter FAQ */}
          <div className="lg:col-span-5 space-y-8">
            <div className="divide-y divide-border border-y border-border">
              {/* Email Row */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Email
                    </div>
                    <a
                      href={personalInfo.socials.email}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.email, 'Email')}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label="Copy email address"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {/* Phone Row */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Phone
                    </div>
                    <span className="text-sm font-medium text-foreground tabular-nums">
                      {personalInfo.phone}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.phone, 'Phone')}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label="Copy phone number"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {/* Location Row */}
              <div className="py-4 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Location
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-xs font-medium text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-xs font-medium text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-xs font-medium text-foreground transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
            </div>

            {/* Recruiter FAQ */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-muted-foreground">
                Quick Answers
              </h3>
              <div className="divide-y divide-border border-y border-border">
                {recruiterFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full py-3.5 min-h-[44px] flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-3.5 text-xs sm:text-sm text-muted leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold font-heading text-foreground">
                  Send a Message
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  Messages go directly to my inbox. Typical response within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-accent-success mx-auto" />
                  <h4 className="text-lg font-bold font-heading text-foreground">
                    Message Sent
                  </h4>
                  <p className="text-sm text-muted max-w-sm mx-auto">
                    Thank you for reaching out. I&apos;ll review your note and get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono text-muted-foreground">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-mono text-muted-foreground">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-mono text-muted-foreground">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Internship inquiry, collaboration, or project discussion"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Share details about the role, project, or timeline..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors resize-y"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    icon={<Send className="w-4 h-4" />}
                    className="w-full sm:w-auto rounded-lg px-6 py-3 min-h-[44px]"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
