
import React from 'react';
import Sigil from './Sigil';

interface RitualSectionProps {
  sigil: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const RitualSection: React.FC<RitualSectionProps> = ({ 
  sigil, 
  title, 
  children, 
  className = "" 
}) => {
  return (
    <section className={`mb-16 ${className}`}>
      <div className="flex items-center gap-4 mb-6">
        <Sigil symbol={sigil} animated />
        <h2 className="text-2xl md:text-3xl font-mono ritual-text">
          {title}
        </h2>
      </div>
      <div className="space-y-6 text-foreground/90 leading-relaxed">
        {children}
      </div>
    </section>
  );
};

export default RitualSection;
