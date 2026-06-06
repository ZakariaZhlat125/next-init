'use client';

export function StatsBar() {
  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="glass-card p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="font-display-lg text-[48px] text-primary-container mb-2">12</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">GLOBAL NODES</div>
          </div>
          <div className="text-center">
            <div className="font-display-lg text-[48px] text-secondary mb-2">99.9%</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">UPTIME</div>
          </div>
          <div className="text-center">
            <div className="font-display-lg text-[48px] text-primary-container mb-2">24/7</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">SUPPORT</div>
          </div>
          <div className="text-center">
            <div className="font-display-lg text-[48px] text-secondary mb-2">&lt;1ms</div>
            <div className="font-label-caps text-label-caps text-on-surface-variant">RESPONSE</div>
          </div>
        </div>
      </div>
    </section>
  );
}
