'use client';

export function HeroSection() {
  return (
    <section className="px-8 md:px-32 pt-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-2 mb-8">
        <span className="w-2 h-2 bg-primary-container shadow-[0_0_8px_#00f2ff] animate-pulse"></span>
        <span className="font-label-caps text-label-caps text-primary-container tracking-widest">COMMUNICATION HUB</span>
      </div>
      <h1 className="font-display-lg text-display-lg md:text-[64px] mb-6 leading-none">
        Contact <span className="text-primary-container">Protocol</span>
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
        Initiate communication with the Nexus grid. Our operatives are standing by to assist with deployment, integration, and protocol optimization.
      </p>
    </section>
  );
}
