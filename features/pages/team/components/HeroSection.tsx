'use client';

export function HeroSection() {
  return (
    <section className="px-8 md:px-32 pt-32 pb-12 text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <span className="font-label-caps text-label-caps text-primary-container tracking-[0.3em] uppercase mb-8 block">
          Protocol Layer 01
        </span>
        <h1 className="font-display-lg text-display-lg md:text-[80px] font-bold text-primary-container neon-glow mb-6 leading-none">
          Meet The Grid
        </h1>
        <p className="font-body-md text-body-lg text-on-surface-variant max-w-xl mx-auto">
          The core neural network driving the future of decentralized SaaS. Architecting the next generation of protocol-led security and efficiency.
        </p>
      </div>
      <div className="h-8 w-full hazard-pattern mt-12 opacity-40"></div>
    </section>
  );
}
