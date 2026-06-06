'use client';

export function DashboardSection() {
  return (
    <section className="px-8 md:px-32 mb-16 bg-surface-container-lowest/50 py-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-container/30 to-transparent"></div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display-lg text-display-lg mb-3">Core Dashboard</h2>
          <p className="text-on-surface-variant font-body-md max-w-2xl mx-auto">
            Unified command interface for the Neon Protocol. Monitor every packet, analyze every trend, and deploy updates globally with a single click.
          </p>
        </div>
        <div className="glass-panel rounded-xl overflow-hidden shadow-2xl relative">
          <div className="flex items-center justify-between px-6 py-3 bg-surface-container border-b border-outline-variant">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-error/40"></div>
              <div className="w-3 h-3 rounded-full bg-secondary-container/40"></div>
              <div className="w-3 h-3 rounded-full bg-primary-container/40"></div>
            </div>
            <div className="font-code-sm text-code-sm text-outline">NEON_DASHBOARD_V2.04</div>
            <div className="w-10"></div>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-2 gap-6 items-center justify-center">
              <div className="glass-panel p-6">
                <span className="text-[10px] font-label-caps text-outline uppercase block mb-2">Active Sessions</span>
                <div className="text-headline-md font-display-lg text-primary">12,842</div>
                <span className="text-xs text-primary-container">+14% since peak</span>
              </div>
              <div className="glass-panel p-6">
                <span className="text-[10px] font-label-caps text-outline uppercase block mb-2">Throughput</span>
                <div className="text-headline-md font-display-lg text-secondary">4.2 GB/s</div>
                <span className="text-xs text-secondary">Optimal Performance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-container/30 to-transparent"></div>
    </section>
  );
}
