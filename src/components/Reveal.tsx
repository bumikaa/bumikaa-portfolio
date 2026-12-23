import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className = '', y = 14 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
