
import React from 'react';
import { Button } from '@/components/ui/button';
import Sigil from './Sigil';

const CallToAction: React.FC = () => {
  return (
    <section className="text-center py-16 mystical-gradient rounded-lg border border-neon-pink/20 border-glow">
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex justify-center gap-4 mb-6">
          <Sigil symbol="🪞" animated />
          <Sigil symbol="🛠" animated />
          <Sigil symbol="📡" animated />
        </div>

        <h3 className="text-3xl font-mono mb-6 ritual-text">
          Come Build Different Worlds
        </h3>

        <p className="text-lg mb-8 text-foreground/90 font-mystical leading-relaxed">
          The ritual of computing was never meant to be about speed or scale or surveillance.<br/>
          It was meant to be about bringing impossible worlds into being through the careful application of structured thought.
        </p>

        <div className="space-y-4">
          <Button 
            size="lg" 
            className="bg-neon-pink hover:bg-neon-purple transition-all duration-300 text-white font-mono text-lg px-8 py-3 border-glow"
          >
            <Sigil symbol="🔗" className="mr-2" />
            Enter ritualstack.ai
          </Button>

          <div className="flex flex-wrap justify-center gap-2 text-sm font-mono text-foreground/60">
            <span className="bg-ritual-deep/50 px-3 py-1 rounded border border-neon-cyan/20">#float</span>
            <span className="bg-ritual-deep/50 px-3 py-1 rounded border border-neon-pink/20">#ritual-computing</span>
            <span className="bg-ritual-deep/50 px-3 py-1 rounded border border-neon-orange/20">#neurodivergent-tech</span>
            <span className="bg-ritual-deep/50 px-3 py-1 rounded border border-neon-purple/20">#mystical-systems</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
