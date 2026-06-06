'use client';

export function HeroSection() {
  return (
    <section className="px-8 md:px-32 pt-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-2 mb-8">
        <span className="w-2 h-2 bg-primary-container shadow-[0_0_8px_#00f2ff] animate-pulse"></span>
        <span className="font-label-caps text-label-caps text-primary-container tracking-widest">NEON PROTOCOL ACTIVATED</span>
      </div>
      <h1 className="font-display-lg text-display-lg md:text-[64px] mb-6 leading-none">
        Next-Gen <span className="text-primary-container">Quantum Services</span> for the Neural Era
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
        NexusSaaS provides the foundational infrastructure for decentralized intelligence. Deploy edge computing nodes, secure your neural assets, and orchestrate global operations with sub-millisecond latency.
      </p>
    </section>
  );
}
