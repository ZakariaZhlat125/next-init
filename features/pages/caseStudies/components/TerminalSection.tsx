'use client';

export function TerminalSection() {
  return (
    <section className="mt-xl glass-panel rounded-xl overflow-hidden">
      <div className="bg-surface-container-high px-md py-base border-b border-white/10 flex justify-between items-center">
        <div className="flex gap-xs">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <div className="font-code-sm text-code-sm text-on-surface-variant">
          nexus_root@case_studies: ~
        </div>
        <div className="w-12"></div>
      </div>
      <div className="p-md md:p-lg bg-black/40 font-code-sm text-code-sm text-primary-container leading-relaxed min-h-[300px]">
        <p className="mb-base">
          <span className="text-secondary">$</span> initiating_global_audit
          --verbose
        </p>
        <p className="mb-xs text-on-surface-variant opacity-60">
          [LOG] Connection established: NODE_PARIS_01
        </p>
        <p className="mb-xs text-on-surface-variant opacity-60">
          [LOG] Connection established: NODE_NYC_04
        </p>
        <p className="mb-xs text-on-surface-variant opacity-60">
          [LOG] Connection established: NODE_SINGAPORE_09
        </p>
        <p className="mb-base text-primary-container">
          [SUCCESS] Handshake complete. Fetching real-time efficiency
          metrics...
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md py-md">
          <div className="flex items-center gap-md">
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden border border-white/10">
              <div className="h-full bg-primary-container shadow-[0_0_10px_rgba(0,242,255,0.8)] transition-all duration-1000" style={{ width: '78%' }}></div>
            </div>
            <span className="min-w-[60px]">78.4%</span>
          </div>
          <div className="flex items-center gap-md">
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden border border-white/10">
              <div className="h-full bg-secondary shadow-[0_0_10px_rgba(236,177,255,0.8)] transition-all duration-1000" style={{ width: '92%' }}></div>
            </div>
            <span className="min-w-[60px]">92.1%</span>
          </div>
        </div>
        <p className="text-on-surface-variant mt-md animate-pulse">
          &gt; Monitoring grid integrity... cursor ready _
        </p>
      </div>
    </section>
  );
}
