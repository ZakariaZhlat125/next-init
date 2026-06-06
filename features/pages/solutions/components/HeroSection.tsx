'use client';

export function HeroSection() {
  return (
    <section className="px-8 md:px-32 mb-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6">
          <span className="font-label-caps text-label-caps text-primary-container mb-8 block tracking-widest uppercase">Protocol Alpha-7</span>
          <h1 className="font-display-lg text-display-lg mb-6 leading-none">
            Neon Protocol <br />
            <span className="text-primary-container neon-glow">Solutions</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
            The next generation of infrastructure logic. Decouple your operational overhead with the NexusSaaS Neon Protocol, architected for zero-latency execution.
          </p>
          <div className="mt-8 flex gap-6">
            <button className="bg-primary-container text-on-primary px-8 py-4 font-label-caps text-label-caps rounded hover:shadow-[0_0_25px_rgba(0,242,255,0.5)] transition-all">
              Initialize Deployment
            </button>
            <button className="border border-primary-container text-primary-container px-8 py-4 font-label-caps text-label-caps rounded hover:bg-primary-container/10 transition-all">
              View Whitepaper
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
