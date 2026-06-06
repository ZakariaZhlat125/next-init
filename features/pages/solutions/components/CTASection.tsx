'use client';

export function CTASection() {
  return (
    <section className="px-8 md:px-32 mb-16 max-w-5xl mx-auto">
      <div className="glass-panel p-16 rounded-2xl text-center relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
        <h2 className="font-display-lg text-display-lg mb-6">Ready to Upgrade?</h2>
        <p className="text-on-surface-variant font-body-lg mb-8 max-w-xl mx-auto">
          Join the 500+ enterprises running their global infrastructure on the Neon Protocol. Scale instantly, secure completely.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button className="bg-primary-container text-on-primary px-12 py-4 font-label-caps text-label-caps rounded hover:scale-105 transition-transform">
            Get Started
          </button>
          <button className="border border-outline text-on-surface px-12 py-4 font-label-caps text-label-caps rounded hover:bg-white/5 transition-all">
            Talk to an Architect
          </button>
        </div>
      </div>
    </section>
  );
}
