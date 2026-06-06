'use client';

export function VisionTimeline() {
  return (
    <section className="px-margin py-xl max-w-screen-2xl mx-auto">
      <div className="mb-lg">
        <h2 className="font-display-lg text-display-lg mb-base">Vision Timeline</h2>
        <div className="h-1 w-24 bg-primary-container shadow-[0_0_10px_#00f2ff]"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="relative group">
          <div className="absolute -top-6 -left-4 font-display-lg text-[64px] text-primary-container/10 font-bold group-hover:text-primary-container/20 transition-colors">01</div>
          <div className="glass-panel p-lg rounded-xl h-full flex flex-col hover:border-primary-container/50 transition-colors duration-500">
            <span className="font-label-caps text-label-caps text-primary-container mb-md">PHASE_INITIATION</span>
            <h4 className="font-headline-md text-headline-md mb-md">The Singularity Engine</h4>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Launching our proprietary core that facilitates seamless cross-chain communication with sub-millisecond latency.
            </p>
            <div className="mt-md flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: 'FILL 1' }}>check_circle</span>
              <span className="font-code-sm text-code-sm text-primary-container">DEPLOYED</span>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -top-6 -left-4 font-display-lg text-[64px] text-primary-container/10 font-bold group-hover:text-primary-container/20 transition-colors">02</div>
          <div className="glass-panel p-lg rounded-xl h-full flex flex-col border-secondary/20 hover:border-secondary/50 transition-colors duration-500">
            <span className="font-label-caps text-label-caps text-secondary mb-md">PHASE_EXPANSION</span>
            <h4 className="font-headline-md text-headline-md mb-md">Neural Interface V1</h4>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Introduction of AI-driven smart contracts that self-optimize based on real-time network congestion and gas market dynamics.
            </p>
            <div className="mt-md flex items-center gap-xs">
              <span className="material-symbols-outlined text-secondary animate-pulse">pending</span>
              <span className="font-code-sm text-code-sm text-secondary">PROCESSING</span>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -top-6 -left-4 font-display-lg text-[64px] text-primary-container/10 font-bold group-hover:text-primary-container/20 transition-colors">03</div>
          <div className="glass-panel p-lg rounded-xl h-full flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-500">
            <span className="font-label-caps text-label-caps text-on-surface-variant mb-md">PHASE_OMNIPRESENCE</span>
            <h4 className="font-headline-md text-headline-md mb-md">The Global Ledger</h4>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Achieving a truly borderless financial ecosystem where liquidity is universal and identities are sovereign.
            </p>
            <div className="mt-md flex items-center gap-xs">
              <span className="material-symbols-outlined text-on-surface-variant">lock_clock</span>
              <span className="font-code-sm text-code-sm text-on-surface-variant">STAGED_FOR_2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
