
import React from 'react';

interface QuoteBlockProps {
  children: React.ReactNode;
  icon?: string;
  variant?: 'default' | 'mystical' | 'warning';
}

const QuoteBlock: React.FC<QuoteBlockProps> = ({ 
  children, 
  icon = "🕯️", 
  variant = "default" 
}) => {
  const variantStyles = {
    default: "border-neon-cyan/40 quote-enhanced",
    mystical: "border-neon-pink/40 quote-enhanced", 
    warning: "border-neon-orange/40 quote-enhanced"
  };

  const iconColors = {
    default: "text-neon-cyan",
    mystical: "text-neon-pink",
    warning: "text-neon-orange"
  };

  return (
    <blockquote className={`
      ${variantStyles[variant]}
      p-6 my-8 font-terminal
      transition-all duration-300 hover:border-opacity-60
    `}>
      <div className="flex items-start gap-4">
        <span className={`text-2xl flex-shrink-0 mt-1 ${iconColors[variant]} sigil`}>
          {icon}
        </span>
        <div className="text-lg font-terminal text-foreground leading-relaxed tracking-terminal">
          {children}
        </div>
      </div>
    </blockquote>
  );
};

export default QuoteBlock;
