'use client';

import React from 'react';
import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  isLoading = false,
  ...props
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const variantStyles = {
    primary:
      'bg-primary hover:bg-primary-hover text-white font-medium border border-primary',
    secondary:
      'bg-surface hover:bg-elevated text-foreground border border-border hover:border-primary',
    outline:
      'bg-transparent hover:bg-surface text-foreground border border-border hover:border-primary',
    ghost:
      'bg-transparent hover:bg-elevated text-muted-foreground hover:text-foreground',
    glow:
      'bg-primary hover:bg-primary-hover text-white font-medium border border-primary',
  };

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 rounded-lg gap-1.5',
    md: 'text-sm px-5 py-2.5 rounded-lg gap-2',
    lg: 'text-sm sm:text-base px-6 py-3 rounded-lg gap-2',
  };

  return (
    <motion.button
      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center justify-center transition-colors duration-150 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
          <span>{children}</span>
          {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
        </>
      )}
    </motion.button>
  );
}
