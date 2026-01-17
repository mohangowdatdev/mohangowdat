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
      className="group relative p-6 md:p-8 rounded-xl glass-panel-hover"
    >
      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/10" />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
          {icon}
        </div>
        
        <h3 className="font-display text-xl md:text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

// Variant for featured/highlighted cards
interface FeaturedCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  tags?: string[];
  status?: 'active' | 'beta' | 'planning';
  delay?: number;
}

export const FeaturedCard = ({ 
  icon, 
  title, 
  description, 
  tags = [], 
  status,
  delay = 0 
}: FeaturedCardProps) => {
  const statusStyles = {
    active: 'status-active',
    beta: 'status-beta',
    planning: 'status-planning',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className="group relative p-6 md:p-8 rounded-xl glass-panel-hover overflow-hidden"
    >
      {/* Gradient accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
            {icon}
          </div>
          {status && (
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[status]}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          )}
        </div>
        
        <h3 className="font-display text-xl md:text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
