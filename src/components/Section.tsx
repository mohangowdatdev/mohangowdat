import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  id?: string;
}

export const Section = ({ children, className = '', muted = false, id }: SectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`py-20 md:py-28 lg:py-32 ${muted ? 'section-muted' : ''} ${className}`}
    >
      <div className="section-container">
        {children}
      </div>
    </motion.section>
  );
};

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  gradient?: boolean;
}

export const SectionHeader = ({ 
  label, 
  title, 
  description, 
  centered = false,
  gradient = false 
}: SectionHeaderProps) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {label && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-primary mb-4"
        >
          <span className="w-8 h-[1px] bg-gradient-to-r from-primary to-transparent" />
          {label}
        </motion.span>
      )}
      <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl mb-4 ${
        gradient ? 'text-gradient' : 'text-foreground'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg text-muted-foreground max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
};

// Glass panel section variant
interface GlassSectionProps {
  children: ReactNode;
  className?: string;
}

export const GlassSection = ({ children, className = '' }: GlassSectionProps) => {
  return (
    <div className={`glass-panel rounded-2xl p-6 md:p-8 lg:p-10 ${className}`}>
      {children}
    </div>
  );
};
