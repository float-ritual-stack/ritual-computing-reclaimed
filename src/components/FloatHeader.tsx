
import React from 'react';
import Sigil from './Sigil';
import { useSiteMetadata } from '../hooks/useSiteMetadata';

const FloatHeader: React.FC = () => {
  const metadata = useSiteMetadata();
  
  return (
    <header className="text-center mb-16 relative font-terminal">
      {/* Terminal status line */}
      <div className="text-left mb-8 font-mono text-sm">
        <div className="status-indicator text-neon-green mb-2">
          SYSTEM ONLINE
        </div>
        <div className="text-muted-foreground">
          <span className="terminal-prompt">connecting to ritual-stack...</span>
        </div>
      </div>

      {/* Main header */}
      <div className="relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-terminal font-bold mb-4 ritual-text tracking-header">
            {metadata.navigation.brand}.dispatch
          </h1>
          <div className="text-sm font-mono text-muted-foreground mb-2 tracking-terminal">
            uid: float.dispatch.2025-06-10.ritual-of-computing
          </div>
          <div className="flex justify-center gap-4 mb-6">
            <Sigil symbol="⚑" animated className="text-neon-cyan" />
            <Sigil symbol="❚" animated className="text-neon-pink" />
            <Sigil symbol="∴" animated className="text-neon-orange" />
          </div>
        </div>

        <h2 className="text-2xl md:text-4xl font-terminal mb-6 text-glow text-foreground">
          "{metadata.quotes.heroQuote}"
        </h2>

        <div className="text-lg text-neon-cyan font-terminal tracking-terminal">
          by <span className="text-neon-pink font-bold">Evan Schultz</span>
        </div>

        <div className="mt-8 text-sm font-mono text-muted-foreground tracking-terminal">
          <span className="text-neon-green">●</span> status: <span className="text-neon-cyan">dispatch</span> • 
          tags: <span className="text-neon-orange">ritual-computing, neurodivergent-tech, burnout-resistance</span>
        </div>
      </div>
    </header>
  );
};

export default FloatHeader;
