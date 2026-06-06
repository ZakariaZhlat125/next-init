'use client';

export function MissionStatusPanel() {
  return (
    <section className="px-margin py-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter max-w-screen-2xl mx-auto">
      <div className="lg:col-span-4 space-y-gutter">
        <div className="glass-panel p-md rounded-xl">
          <h3 className="font-label-caps text-label-caps text-primary-container mb-md">MISSION_STATUS</h3>
          <div className="space-y-base">
            <div className="flex justify-between items-center">
              <span className="font-code-sm text-code-sm opacity-60">System Integrity</span>
              <span className="font-code-sm text-code-sm text-primary-container">99.98%</span>
            </div>
            <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
              <div className="h-full bg-primary-container w-[99.98%] shadow-[0_0_8px_#00f2ff]"></div>
            </div>
            <div className="flex justify-between items-center pt-xs">
              <span className="font-code-sm text-code-sm opacity-60">Node Connectivity</span>
              <span className="font-code-sm text-code-sm text-secondary">Active</span>
            </div>
            <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-[85%] shadow-[0_0_8px_#d05bff]"></div>
            </div>
          </div>
          <div className="mt-lg pt-base border-t border-white/5">
            <div className="flex gap-sm items-center">
              <span className="material-symbols-outlined text-primary-container">security</span>
              <p className="font-body-md text-body-md text-on-surface-variant">Zero-knowledge proof architecture implemented across all tiers.</p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-md rounded-xl hazard-stripe border-primary-container/20">
          <h3 className="font-label-caps text-label-caps text-on-surface mb-xs">URGENT_UPDATE</h3>
          <p className="font-code-sm text-code-sm text-on-surface-variant">Expansion of the Nexus Grid to include Layer 3 synthetic assets is now 72% complete. Anticipate full synchronization by Q4.</p>
        </div>
      </div>
      <div className="lg:col-span-8 h-[500px] rounded-xl overflow-hidden glass-panel relative">
        <img className="w-full h-full object-cover opacity-80 mix-blend-screen" data-alt="A sprawling futuristic laboratory filled with holographic data displays and semi-transparent server racks glowing in electric cyan and neon purple. The atmosphere is dense with digital energy, featuring a sophisticated glassmorphism aesthetic and sharp geometric architectural lines. Soft cinematic lighting highlights the deep obsidian textures of the floors and walls, creating a high-tech sanctuary for digital innovation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU9kXV2fMYUNpaN-ORz1v3wb6AzRy9oqfFu8j9kqcwY8uLxeniG_QLvIZnbsSVhXCh_7wxcexRyeIxA1kMGUtpWu49w90AeqOauetRjdGzfTmzQJw1Z_piA4RFFExW-pES7FCkgNBXCFiC8t9YgTqpQVmFtvTrya2_cFlm_UhaEQCroqTutEF6KCYsXzLBc_o5B1g-JAThq-V8s5lwvHKz4RTs8cAq0TjbTA1WaDioJdrxrH0hWjlU7mSiVx-j21m6KfPc3ZApFGlg"/>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <div className="absolute bottom-md left-md">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md p-md border border-white/10 inline-block">
            <h4 className="font-headline-md text-headline-md mb-xs">Nexus Forge 01</h4>
            <p className="font-label-caps text-label-caps text-primary-container">Primary R&D Facility // Location: [REDACTED]</p>
          </div>
        </div>
      </div>
    </section>
  );
}
