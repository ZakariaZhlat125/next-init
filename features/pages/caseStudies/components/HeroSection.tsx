'use client';

export function HeroSection() {
  return (
    <header className="mb-xl text-center md:text-left">
      <div className="inline-block px-sm py-xs border border-primary-container/30 bg-primary-container/10 mb-md">
        <span className="font-label-caps text-label-caps text-primary-container tracking-widest flex items-center gap-base">
          <span className="w-2 h-2 bg-primary-container animate-pulse"></span>
          NEON PROTOCOL ACTIVATED
        </span>
      </div>
      <h1 className="font-display-lg text-display-lg mb-md max-w-4xl uppercase">
        Operational
        <span className="text-primary-container">Declassified</span> Deployment
        Reports
      </h1>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
        NexusSaaS architecture in the field. Real-time data integrity audits
        and efficiency benchmarks from the Neon Protocol grid.
      </p>
    </header>
  );
}
