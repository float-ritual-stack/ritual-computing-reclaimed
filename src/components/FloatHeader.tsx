
import React from 'react';
import Sigil from './Sigil';

const FloatHeader: React.FC = () => {
  return (
    <header className="text-center mb-16 relative">
      {/* Floating sigils background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sigil symbol="⚑" className="absolute top-10 left-1/4 animate-float text-neon-cyan/20" />
        <Sigil symbol="❚" className="absolute top-32 right-1/3 animate-float text-neon-orange/20" />
        <Sigil symbol="∴" className="absolute bottom-20 left-1/3 animate-float text-neon-purple/20" />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-mono font-bold mb-4 ritual-text">
            FLOAT.dispatch
          </h1>
          <div className="text-sm font-mono text-foreground/60 mb-2">
            uid: float.dispatch.2025-06-10.ritual-of-computing
          </div>
          <div className="flex justify-center gap-2 mb-6">
            <Sigil symbol="⚑" animated />
            <Sigil symbol="❚" animated />
            <Sigil symbol="∴" animated />
          </div>
        </div>

        <h2 className="text-2xl md:text-4xl font-mystical mb-6 text-glow">
          "The Ritual of Computing Has Been Corrupted"
        </h2>

        <div className="text-lg text-foreground/80 font-mono">
          by <span className="text-neon-pink">Evan Schultz</span>
        </div>

        <div className="mt-8 text-sm font-mono text-foreground/60">
          status: <span className="text-neon-cyan">dispatch</span> • 
          tags: <span className="text-neon-orange">ritual-computing, neurodivergent-tech, burnout-resistance</span>
        </div>
      </div>
    </header>
  );
};

export default FloatHeader;
