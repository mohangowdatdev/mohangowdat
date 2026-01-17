import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SignalCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export const SignalCard = ({ icon, title, description, delay = 0 }: SignalCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className="group relative p-6 md:p-8 rounded-lg border border-border bg-card/50 hover:bg-card transition-all duration-300 card-lift"
    >
      {/* Accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-lg" />
      
      <div className="mb-4 text-primary">{icon}</div>
      
      <h3 className="font-display text-xl md:text-2xl text-foreground mb-3">
        {title}
      </h3>
      
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};
