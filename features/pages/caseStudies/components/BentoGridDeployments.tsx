'use client';

export function BentoGridDeployments() {
  return (
    <>
      <h3 className="font-display-lg text-headline-md mb-lg uppercase tracking-widest border-l-4 border-primary-container pl-md">
        Regional Deployments
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="glass-panel rounded-xl p-md hover:translate-y-[-8px] transition-all duration-300">
          <div className="mb-md">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest bg-secondary/10 px-xs py-1">
              DEPLOYMENT_ALPHA
            </span>
          </div>
          <h4 className="font-headline-md text-headline-md mb-base">
            Obsidian Mesh
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md h-24 overflow-hidden">
            Implementation of decentralized ledger nodes across 40 edge
            locations in Tokyo. Seamless synchronization with Neon Core.
          </p>
          <div className="flex justify-between items-end">
            <div className="font-code-sm text-code-sm">
              <div className="text-on-surface-variant">Load Index</div>
              <div className="text-primary-container">12.4% Average</div>
            </div>
            <span className="material-symbols-outlined text-primary-container">arrow_outward</span>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-md hover:translate-y-[-8px] transition-all duration-300 border-l-4 border-primary-container">
          <div className="mb-md">
            <span className="font-label-caps text-[10px] text-primary-container tracking-widest bg-primary-container/10 px-xs py-1">
              SYSTEM_CRITICAL
            </span>
          </div>
          <h4 className="font-headline-md text-headline-md mb-base">Void Sync</h4>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md h-24 overflow-hidden">
            Cloud virtualization for deep-sea mining operations. Harsh
            environment data recovery protocol execution.
          </p>
          <div className="flex justify-between items-end">
            <div className="font-code-sm text-code-sm">
              <div className="text-on-surface-variant">Data Integrity</div>
              <div className="text-primary-container">99.9999% Verified</div>
            </div>
            <span className="material-symbols-outlined text-primary-container">arrow_outward</span>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-md hover:translate-y-[-8px] transition-all duration-300">
          <div className="mb-md">
            <span className="font-label-caps text-[10px] text-tertiary-fixed-dim tracking-widest bg-white/5 px-xs py-1">
              BETA_PROTOCOL
            </span>
          </div>
          <h4 className="font-headline-md text-headline-md mb-base">Prism Gate</h4>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md h-24 overflow-hidden">
            Real-time visual rendering pipeline for global simulation engines.
            Overcoming cross-continental bandwidth caps.
          </p>
          <div className="flex justify-between items-end">
            <div className="font-code-sm text-code-sm">
              <div className="text-on-surface-variant">Render Thru</div>
              <div className="text-primary-container">144 FPS Global</div>
            </div>
            <span className="material-symbols-outlined text-primary-container">arrow_outward</span>
          </div>
        </div>
      </div>
    </>
  );
}
