'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  type?: 'cyan' | 'purple' | 'pink' | 'rainbow' | 'editorial';
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  className = '',
  type = 'editorial',
}) => {
  if (type === 'editorial') {
    return <span className={`text-editorial-ink dark:text-editorial-bg ${className}`}>{children}</span>;
  }

  const gradients = {
    cyan: 'from-editorial-ink via-editorial-accent to-editorial-ink dark:from-editorial-bg dark:via-editorial-mint dark:to-editorial-bg',
    purple: 'from-editorial-accent via-editorial-ink to-editorial-accent dark:from-editorial-mint dark:via-editorial-bg dark:to-editorial-mint',
    pink: 'from-editorial-ink to-editorial-accent dark:from-editorial-bg dark:to-editorial-mint',
    rainbow: 'from-editorial-ink via-editorial-accent to-editorial-ink dark:from-editorial-bg dark:via-editorial-mint dark:to-editorial-bg',
  };

  return (
    <span
      className={`bg-gradient-to-r ${gradients[type]} bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
};

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'mint' | 'dark-outline';
  className?: string;
  download?: boolean | string;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  download,
}) => {
  const variants = {
    primary:
      'bg-editorial-ink text-editorial-bg hover:bg-editorial-ink/90 dark:bg-editorial-bg dark:text-editorial-ink dark:hover:bg-editorial-bg/90',
    secondary:
      'bg-editorial-bg text-editorial-ink border border-editorial-stroke hover:bg-editorial-paper dark:bg-editorial-panel dark:text-editorial-bg dark:border-white/15 dark:hover:bg-white/10',
    tertiary:
      'bg-editorial-paper text-editorial-ink border border-editorial-stroke hover:border-editorial-ink/40 dark:bg-editorial-panel dark:text-editorial-bg dark:border-white/15',
    mint:
      'bg-editorial-mint text-editorial-dark hover:brightness-95',
    'dark-outline':
      'bg-editorial-panel text-editorial-bg border border-editorial-stroke/40 hover:border-editorial-mint',
  };

  const baseClasses = `px-5 py-2.5 h-[44px] rounded-[8px] text-xs font-medium inline-flex items-center justify-center gap-2 transition-all duration-200 ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        onClick={onClick}
        download={download}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'bordered' | 'dark' | 'paper';
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  onClick,
}) => {
  const variants = {
    default:
      'bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10 shadow-editorial hover:shadow-editorial-hover',
    glass:
      'bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10 shadow-editorial hover:shadow-editorial-hover',
    bordered:
      'bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 shadow-editorial hover:shadow-editorial-hover',
    dark:
      'bg-editorial-panel border border-editorial-stroke/30 text-editorial-bg',
    paper:
      'bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10',
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-[12px] p-5 transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
};

interface TagProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'mint';
  className?: string;
}

export const EditorialTag: React.FC<TagProps> = ({
  children,
  variant = 'light',
  className = '',
}) => {
  const styles = {
    light:
      'bg-editorial-paper text-editorial-ink border border-editorial-stroke dark:bg-editorial-dark dark:text-editorial-muted-dark dark:border-white/15',
    dark:
      'bg-editorial-panel text-editorial-muted-dark border border-editorial-stroke/40',
    mint:
      'bg-editorial-mint/20 text-editorial-ink dark:text-editorial-mint border border-editorial-mint/50',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 h-[26px] rounded-[13px] text-[10px] font-medium tracking-tight ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

interface SectionTitleProps {
  index?: string;
  title: string;
  subtitle?: string;
  animated?: boolean;
  darkSurface?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  index,
  title,
  subtitle,
  animated = true,
  darkSurface = false,
}) => {
  const variants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={animated ? variants : undefined}
      initial={animated ? 'hidden' : undefined}
      whileInView={animated ? 'visible' : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-8 text-left"
    >
      {index && (
        <p
          className={`text-[11px] font-bold uppercase tracking-[0.08em] mb-2 ${
            darkSurface ? 'text-editorial-mint' : 'text-editorial-accent dark:text-editorial-mint'
          }`}
        >
          {index}
        </p>
      )}
      <h2
        className={`text-[28px] md:text-[30px] font-bold leading-tight tracking-tight ${
          darkSurface ? 'text-editorial-bg' : 'text-editorial-ink dark:text-editorial-bg'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-[13px] md:text-[14px] max-w-3xl leading-relaxed ${
            darkSurface ? 'text-editorial-muted-dark' : 'text-editorial-muted dark:text-editorial-muted-dark'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
