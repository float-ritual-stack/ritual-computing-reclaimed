
import React from 'react';

interface SigilProps {
  symbol: string;
  className?: string;
  animated?: boolean;
}

const Sigil: React.FC<SigilProps> = ({ symbol, className = "", animated = false }) => {
  return (
    <span 
      className={`
        sigil text-neon-pink font-mono text-xl
        ${animated ? 'animate-pulse-glow' : ''}
        ${className}
      `}
    >
      {symbol}
    </span>
  );
};

export default Sigil;
