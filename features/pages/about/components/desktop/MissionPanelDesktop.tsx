'use client';

import { MISSION_STATUSES } from '../../constants/about.constants';

export function MissionPanelDesktop() {
  return (
    <section className="px-margin py-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter max-w-screen-2xl mx-auto">
      <div className="lg:col-span-4 space-y-gutter">
        <div className="glass-panel p-md rounded-xl">
          <h3 className="font-mono text-label-caps text-primary mb-md">MISSION_STATUS</h3>
          <div className="space-y-base">
            {MISSION_STATUSES.map((status) => (
              <div key={status.label}>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-code-sm opacity-60">{status.label}</span>
                  <span className={`font-mono text-code-sm ${
                    status.status === 'active' ? 'text-primary' : 'text-secondary'
                  }`}>
                    {status.value}
                  </span>
                </div>
                <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden mt-1">
                  <div
                    className={`h-full ${
                      status.status === 'active' ? 'bg-primary shadow-neon-sm' : 'bg-secondary shadow-neon-secondary'
                    }`}
                    style={{ width: status.value }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-lg pt-base border-t border-white/5">
            <div className="flex gap-sm items-center">
              <span className="material-symbols-outlined text-primary">security</span>
              <p className="font-sans text-body-md text-on-surface-variant">
                Zero-knowledge proof architecture implemented across all tiers.
              </p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-md rounded-xl hazard-stripe border-primary/20">
          <h3 className="font-mono text-label-caps text-on-surface mb-xs">URGENT_UPDATE</h3>
          <p className="font-mono text-code-sm text-on-surface-variant">
            Expansion of the Nexus Grid to include Layer 3 synthetic assets is now 72% complete. Anticipate full synchronization by Q4.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 h-[500px] rounded-xl overflow-hidden glass-panel relative">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/10 opacity-80 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-md left-md">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md p-md border border-white/10 inline-block">
            <h4 className="font-display text-headline-md mb-xs">Nexus Forge 01</h4>
            <p className="font-mono text-label-caps text-primary">Primary R&D Facility // Location: [REDACTED]</p>
          </div>
        </div>
      </div>
    </section>
  );
}
