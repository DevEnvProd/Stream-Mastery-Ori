import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ReactNode, HTMLAttributes, Key } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  key?: Key;
}

export function Card({ children, className, hover = true, ...props }: CardProps) {
  return (
    <motion.div
      {...props}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={cn(
        "glass rounded-2xl overflow-hidden transition-all duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function Badge({ children, variant = 'primary' }: { children: ReactNode, variant?: 'primary' | 'secondary' | 'accent' | 'sponsored' }) {
  const variants = {
    primary: "bg-primary/20 text-primary border-primary/30",
    secondary: "bg-secondary/20 text-secondary border-secondary/30",
    accent: "bg-accent/20 text-accent border-accent/30",
    sponsored: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  };

  return (
    <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border", variants[variant])}>
      {children}
    </span>
  );
}

export function SectionHeading({ title, subtitle, align = 'center' }: { title: string, subtitle?: string, align?: 'left' | 'center' }) {
  return (
    <div className={cn("mb-12", align === 'center' ? "text-center" : "text-left")}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-black mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/50 text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
