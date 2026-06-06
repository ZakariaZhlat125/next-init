'use client';

export function BentoStatsSection() {
  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[400px]">
        <div className="md:col-span-2 glass-card p-6 flex flex-col justify-center">
          <span className="material-symbols-outlined text-primary-container text-[48px] mb-8">cloud_sync</span>
          <h2 className="font-headline-md text-headline-md text-primary mb-2">The Network Core</h2>
          <p className="font-body-md text-on-surface-variant">
            Our team operates across 12 distributed nodes globally, maintaining a constant presence in the digital void to ensure your SaaS protocol never sleeps.
          </p>
        </div>
        <div className="md:col-span-1 glass-card p-6 border-l-4 border-l-primary-container flex flex-col justify-end">
          <span className="font-display-lg text-[64px] font-bold text-primary-container neon-glow leading-none">24/7</span>
          <span className="font-label-caps text-label-caps text-secondary-fixed mt-8">PROTOCOL MONITORING</span>
        </div>
        <div className="md:col-span-1 glass-card p-6 bg-primary-container/5 flex flex-col justify-end overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <span className="material-symbols-outlined text-[120px]">security</span>
          </div>
          <span className="font-display-lg text-[64px] font-bold text-primary-container neon-glow leading-none">0</span>
          <span className="font-label-caps text-label-caps text-secondary-fixed mt-8">BREACH INCIDENTS</span>
        </div>
      </div>
    </section>
  );
}
