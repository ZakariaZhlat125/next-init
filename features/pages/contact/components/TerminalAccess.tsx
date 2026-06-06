'use client';

export function TerminalAccess() {
  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="glass-card p-8 bg-surface-container-lowest">
        <div className="flex items-center gap-2 mb-6">
          <span className="material-symbols-outlined text-primary-container">terminal</span>
          <h2 className="font-headline-md text-headline-md text-primary">Terminal Access</h2>
        </div>
        <p className="text-on-surface-variant mb-6">
          Direct terminal access for enterprise partners. Connect to our secure shell for real-time monitoring and configuration.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 p-4 border border-white/10">
            <span className="font-label-caps text-[10px] text-on-surface-variant block">PROTOCOL</span>
            <span className="font-code-sm text-code-sm text-primary-container">SSH-2.0</span>
          </div>
          <div className="bg-white/5 p-4 border border-white/10">
            <span className="font-label-caps text-[10px] text-on-surface-variant block">PORT</span>
            <span className="font-code-sm text-code-sm text-primary-container">4422</span>
          </div>
          <div className="bg-white/5 p-4 border border-white/10">
            <span className="font-label-caps text-[10px] text-on-surface-variant block">ENCRYPTION</span>
            <span className="font-code-sm text-code-sm text-primary-container">AES-256</span>
          </div>
        </div>
      </div>
    </section>
  );
}
