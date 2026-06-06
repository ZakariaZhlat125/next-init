'use client';

export function BentoGridSolutions() {
  return (
    <section className="px-8 md:px-32 mb-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
        {/* Global Mesh Network Card */}
        <div className="md:col-span-2 md:row-span-2 glass-panel p-6 flex flex-col justify-between card-glow transition-all">
          <div>
            <div className="w-12 h-12 bg-primary-container/20 flex items-center justify-center rounded-sm mb-6 border border-primary-container/40">
              <span className="material-symbols-outlined text-primary-container">hub</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-6">Global Mesh Network</h3>
            <p className="text-on-surface-variant font-body-md">
              A decentralized routing architecture that bypasses traditional backbone congestion. Our protocol utilizes quantum-safe tunneling to ensure 99.999% uptime across 142 edge nodes globally.
            </p>
          </div>
          <div className="mt-6">
            <div className="flex justify-between font-label-caps text-[10px] text-outline mb-2 uppercase">
              <span>Latency (Global Avg)</span>
              <span className="text-primary-container">0.04ms</span>
            </div>
            <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary-container w-[92%] animate-pulse-cyan"></div>
            </div>
          </div>
        </div>

        {/* Quantum Analytics */}
        <div className="md:col-span-2 glass-panel p-6 flex items-center gap-6 card-glow transition-all">
          <div className="flex-1">
            <h3 className="font-headline-md text-headline-md text-primary mb-3">Quantum Analytics</h3>
            <p className="text-on-surface-variant font-body-md text-sm">
              Real-time predictive modeling with sub-millisecond data ingestion.
            </p>
          </div>
          <div className="w-24 h-24 border border-outline-variant rounded-full flex items-center justify-center relative">
            <span className="material-symbols-outlined text-secondary text-4xl animate-spin" style={{ animationDuration: '8s' }}>monitoring</span>
            <div className="absolute inset-0 border-2 border-primary-container/20 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
          </div>
        </div>

        {/* Security Matrix */}
        <div className="glass-panel p-6 card-glow transition-all">
          <span className="material-symbols-outlined text-primary-container mb-3">security</span>
          <h4 className="font-label-caps text-label-caps text-primary mb-2">Security Matrix</h4>
          <p className="text-xs text-on-surface-variant">Self-healing zero trust layers.</p>
        </div>

        {/* API Integration */}
        <div className="glass-panel p-6 card-glow transition-all">
          <span className="material-symbols-outlined text-primary-container mb-3">api</span>
          <h4 className="font-label-caps text-label-caps text-primary mb-2">API Forge</h4>
          <p className="text-xs text-on-surface-variant">Automated SDK generation for any stack.</p>
        </div>
      </div>
    </section>
  );
}
