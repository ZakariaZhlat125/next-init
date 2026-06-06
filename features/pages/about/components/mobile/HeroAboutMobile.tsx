'use client';

export function HeroAboutMobile() {
  return (
    <section className="mb-xl relative rounded-xl overflow-hidden min-h-[530px] flex items-center p-lg glass-panel shadow-neon">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/10 opacity-30 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a12] via-[#0a0a12]/80 to-transparent" />
      </div>
      <div className="relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-sm bg-primary/15 border border-primary/30 px-3 py-1 rounded mb-md">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-label-caps text-primary">MISSION_STATUS: ACTIVE</span>
        </div>
        <h1 className="font-display text-display-lg-mobile md:text-[72px] text-on-surface mb-md leading-tight">
          We don't just predict the future.<br />
          <span className="text-primary text-glow">We Code It.</span>
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant mb-lg max-w-2xl">
          NEXUS_SAAS was initialized with a singular directive: dismantle legacy infrastructure and architect the next paradigm of neural-net enabled enterprise solutions.
        </p>
        <button className="bg-primary text-on-primary-fixed hover:shadow-neon-lg px-lg py-sm font-mono text-label-caps rounded transition-all duration-300">
          INITIALIZE_CONTACT
        </button>
      </div>
    </section>
  );
}
