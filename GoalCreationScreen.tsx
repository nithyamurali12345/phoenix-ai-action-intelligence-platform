import {motion} from 'motion/react';
import React from 'react';

export function Button({children, onClick, variant = 'primary', className = ''}: {children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary'; className?: string}) {
  const baseClass = "px-6 py-3 rounded-full font-medium transition-all duration-200 active:scale-95";
  const variants = {
    primary: "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500",
    secondary: "bg-transparent border border-blue-500/50 text-blue-300 hover:bg-blue-950/30"
  };

  return (
    <motion.button
      whileHover={{scale: 1.05}}
      onClick={onClick}
      className={`${baseClass} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
