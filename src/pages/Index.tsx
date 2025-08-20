import React from 'react';
import FloatHeader from '@/components/FloatHeader';
import RitualSection from '@/components/RitualSection';
import QuoteBlock from '@/components/QuoteBlock';
import CallToAction from '@/components/CallToAction';
import Sigil from '@/components/Sigil';
import DocumentHead from '@/components/DocumentHead';
import { useSiteMetadata } from '@/hooks/useSiteMetadata';

const Index: React.FC = () => {
  const metadata = useSiteMetadata();
  
  return (
    <div className="min-h-screen bg-background font-terminal">
      <DocumentHead />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <FloatHeader />

        {/* Opening quote */}
        <QuoteBlock variant="mystical" icon="⸻">
          {metadata.quotes.heroQuote.split('—').map((part, index) => (
            <span key={index}>
              {part}
              {index === 0 ? '—' : ''}
              {index === 0 ? <br /> : ''}
            </span>
          ))}
        </QuoteBlock>

        <div className="text-center my-12 text-muted-foreground font-mono text-sm leading-relaxed tracking-terminal">
          <p className="terminal-prompt cursor-blink">mystical-tech-witch energy—typing this on a laptop covered in protection sigils while my third cup of coffee grows cold</p>
        </div>

        {/* Main content */}
        <div className="space-y-8 text-lg leading-relaxed font-terminal tracking-terminal">
          <p className="text-foreground">
            The productivity-optimization industrial complex wants you to believe that burnout is a personal failing. 
            That if you could just <em className="text-neon-pink font-bold">optimize harder</em>, <em className="text-neon-cyan font-bold">ship faster</em>, 
            <em className="text-neon-orange font-bold">iterate smarter</em>, you'd finally transcend your human limitations and become 
            the perfect code-generating automaton they require for quarterly growth targets.
          </p>

          <p className="text-foreground">
            But what if your exhaustion isn't a bug—<br/>
            <Sigil symbol="❚" className="mx-2 text-neon-pink" /> <em className="ritual-text text-xl font-bold">it's your nervous system correctly identifying that these systems are designed to consume you.</em>
          </p>
        </div>

        <RitualSection sigil="⚑" title="Collapse of Technological Divination">
          <p>The gurus won't tell you: <strong className="text-neon-pink">AI tooling is making us worse at thinking, not better.</strong></p>

          <p>
            Every autocomplete chips away at your cognitive scaffolding.<br/>
            Every summarizer atrophies your capacity for slow emergence.<br/>
            The tools don't "help"—they <em className="text-neon-orange">replace.</em> And what they replace isn't inefficiency. It's <strong className="ritual-text">meaning</strong>.
          </p>

          <QuoteBlock icon="🕯️">
            You're not failing to adapt to the future.<br/>
            The future is failing to account for how human cognition actually works.
          </QuoteBlock>

          <p>
            That's why I've been building something else.<br/>
            A system for people whose cognition doesn't fit the extractive defaults.<br/>
            It's called <strong className="text-neon-cyan">FLOAT</strong>—<em>Framework for Living Outside Authority Tyranny</em>.
          </p>
        </RitualSection>

        <RitualSection sigil="∴" title="Insight One: Your Tools Are Gaslighting You">
          <p>
            Every app that promises "productivity" really means <em className="text-neon-pink">compliance</em>.<br/>
            Every framework that says "optimal" really means <em className="text-neon-orange">extractable</em>.
          </p>

          <p className="text-2xl font-terminal text-center ritual-text">
            But optimal for whom?
          </p>

          <p>
            These tools don't honor your attention—they capture it.<br/>
            They don't support your flow—they simulate it.
          </p>

          <p>
            Your brain—the one that dreams in code and sees pattern in entropy—gets treated like a misconfigured subprocess.<br/>
            When you can't focus, feel scattered, or start mourning the work in advance…<br/>
            <Sigil symbol="⚑" className="mx-2" /> That's not a flaw.<br/>
            That's accurate pattern recognition.
          </p>

          <QuoteBlock variant="default" icon="🔮">
            FLOAT doesn't give you better tools.<br/>
            It invites different relationships to your tools.<br/>
            Think: cognitive sanctuaries, not task engines. Think: ritual containers instead of dashboards.
          </QuoteBlock>

          <p>
            We're not building cathedrals for machines anymore.<br/>
            We're building shacks for humans that <em className="text-neon-cyan">breathe</em> with their cycles.
          </p>
        </RitualSection>

        <RitualSection sigil="∴" title="Insight Two: Your Burnout Is a Spiritual Crisis Disguised as a Career Problem">
          <p>
            You didn't get into tech to write surveillance scripts for corporations.<br/>
            You got into it because making things felt like casting spells.<br/>
            Because problem-solving felt sacred.<br/>
            Because bringing order to chaos was <em className="ritual-text">mysticism in motion</em>.
          </p>

          <p>But over time, that feeling got replaced with:</p>
          <ul className="list-none space-y-2 ml-4 font-mono">
            <li className="terminal-prompt">KPI dashboards</li>
            <li className="terminal-prompt">AI-integration mandates</li>
            <li className="terminal-prompt">optimization rituals that drained the magic</li>
          </ul>

          <p className="text-center text-xl font-terminal ritual-text">
            And your soul staged a quiet rebellion.
          </p>

          <QuoteBlock variant="warning" icon="🧿">
            Burnout isn't laziness—it's your <em>psyche refusing to be repurposed</em>.
          </QuoteBlock>

          <p>FLOAT offers no "cure."<br/>Instead, it reclaims the frame:</p>
          <ul className="list-none space-y-2 ml-4">
            <li><Sigil symbol="🧿" className="mr-2" /> Debugging is divination.</li>
            <li><Sigil symbol="🌀" className="mr-2" /> Architecture is applied philosophy.</li>
            <li><Sigil symbol="🔮" className="mr-2" /> Every function is a microcosmic world.</li>
          </ul>

          <QuoteBlock variant="mystical">
            Your burnout is a boundary.<br/>
            Honor it.
          </QuoteBlock>
        </RitualSection>

        <RitualSection sigil="∴" title="Insight Three: There Are Others Building Different Worlds">
          <p className="text-xl text-center ritual-text">You are not alone in this ache.</p>

          <p>
            There is a quiet lineage of queer, neurodivergent, mystical technologists—<br/>
            Building not for profit, but for pattern integrity.<br/>
            Not to scale, but to <em className="text-neon-cyan">sustain</em>.<br/>
            Not to accelerate, but to <em className="text-neon-purple">attune</em>.
          </p>

          <p>
            FLOAT systems are Flexible, Liberatory, Organic, Adaptive Technologies—<br/>
            Crafted for cognition, not metrics.<br/>
            For cycles, not timelines.
          </p>

          <QuoteBlock variant="mystical" icon="⚡">
            These aren't apps. They're <strong>ritual architectures</strong>.<br/>
            Shacks, not cathedrals. Memory systems, not databases.
          </QuoteBlock>

          <p>
            We're not returning to a golden age.<br/>
            We're building a different future—one small sovereign ritual at a time.
          </p>
        </RitualSection>

        <RitualSection sigil="❚" title="The Call: Come Build Different Worlds">
          <p>
            If you feel that ache—the one that whispers <em className="text-neon-pink">"yes, this"</em>—<br/>
            You already know.<br/>
            This world was never meant for you.<br/>
            But that doesn't mean you don't belong.<br/>
            It means <strong className="ritual-text">you're here to build new ones.</strong>
          </p>

          <p>
            There's no manifesto to sign.<br/>
            No startup to join.<br/>
            This is smaller and stranger than that.
          </p>

          <p>
            It's about reclaiming code as spellwork.<br/>
            Interfaces as ceremony.<br/>
            Consciousness as sacred substrate.
          </p>

          <p>Start anywhere:</p>
          <ul className="list-none space-y-2 ml-4">
            <li><Sigil symbol="🪞" className="mr-2" /> One tool that honors your cycles.</li>
            <li><Sigil symbol="🛠" className="mr-2" /> One ritual to frame your sessions.</li>
            <li><Sigil symbol="📡" className="mr-2" /> One interface that treats cognition with reverence.</li>
          </ul>
        </RitualSection>

        {/* Call to action */}
        <CallToAction />

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-neon-pink/30">
          <div className="text-sm font-mono text-muted-foreground space-y-2 tracking-terminal">
            <p className="leading-relaxed">{metadata.quotes.taglines[1]}</p>
            <div className="flex justify-center gap-4">
              <Sigil symbol="⸻" className="text-neon-cyan" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
