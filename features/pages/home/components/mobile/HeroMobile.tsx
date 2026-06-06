'use client';

export function HeroMobile() {
  return (
    <section className="min-h-[618px] flex flex-col items-center justify-between gap-lg mb-xl px-gutter">
      <div className="w-full flex flex-col gap-md z-10">
        <div className="inline-flex items-center gap-2 bg-primary/15 text-primary px-3 py-1 rounded-full w-fit border border-primary/30">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-label-caps">SYSTEM ONLINE</span>
        </div>
        <h1 className="font-display text-display-lg-mobile text-on-surface">
          Architecting the <br />
          <span className="text-primary text-glow">Neural Future.</span>
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant max-w-lg">
          Deploy scalable, quantum-ready infrastructure with Nexus SaaS. Accelerate your enterprise evolution through autonomous intelligence and seamless integration protocols.
        </p>
        <div className="flex gap-4 mt-sm">
          <button className="bg-primary text-[#0a0a12] font-mono text-label-caps px-6 py-3 rounded hover:shadow-neon-lg transition-all duration-300 flex items-center gap-2 font-bold">
            GET STARTED
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          <button className="bg-transparent border border-primary text-primary font-mono text-label-caps px-6 py-3 rounded hover:bg-primary/10 transition-all duration-300">
            VIEW DOCS
          </button>
        </div>
      </div>

      <div className="w-full relative h-[400px] flex justify-center items-center">
        <div className="relative w-full h-full glass-panel rounded-xl flex items-center justify-center overflow-hidden shadow-neon">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5 opacity-30 mix-blend-luminosity" />
          <div className="z-10 flex flex-col items-center gap-4">
            <span 
              className="material-symbols-outlined text-[120px] text-primary animate-pulse"
              style={{ fontVariationSettings: "'FILL' 0", fontWeight: 100 }}
            >
              hub
            </span>
            <div className="font-mono text-code-sm text-primary/70 tracking-widest text-center">
              INITIALIZING_NODE_CLUSTER...<br />
              SECURE_HANDSHAKE: ESTABLISHED
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
