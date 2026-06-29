import {motion} from 'motion/react';
import React from 'react';

export function Card({children, className = ''}: {children: React.ReactNode; className?: string}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 10}}
      animate={{opacity: 1, y: 0}}
      className={`bg-slate-900 border border-blue-500/20 rounded-2xl p-6 shadow-[0_0_15px_rgba(30,58,138,0.1)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
