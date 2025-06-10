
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
    default: "border-neon-cyan/40 bg-ritual-deep/30 quote-enhanced",
    mystical: "border-neon-purple/40 bg-ritual-blood/30 quote-enhanced",
    warning: "border-neon-orange/40 bg-ritual-ember/30 quote-enhanced"
  };

  return (
    <blockquote className={`
      border-l-4 pl-6 py-6 my-8 rounded-r-lg
      ${variantStyles[variant]}
      transition-all duration-300 hover:bg-opacity-40
    `}>
      <div className="flex items-start gap-4">
        <span className="text-2xl flex-shrink-0 mt-1 filter drop-shadow-lg">{icon}</span>
        <div className="text-lg font-mystical text-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </blockquote>
  );
};

export default QuoteBlock;
