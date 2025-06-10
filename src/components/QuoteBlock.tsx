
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
    default: "border-neon-cyan/30 bg-ritual-deep/20",
    mystical: "border-neon-purple/30 bg-ritual-blood/20",
    warning: "border-neon-orange/30 bg-ritual-ember/20"
  };

  return (
    <blockquote className={`
      border-l-4 pl-6 py-4 my-6 
      ${variantStyles[variant]}
      border-glow relative
    `}>
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 mt-1">{icon}</span>
        <div className="text-lg italic font-mystical text-foreground/95">
          {children}
        </div>
      </div>
    </blockquote>
  );
};

export default QuoteBlock;
