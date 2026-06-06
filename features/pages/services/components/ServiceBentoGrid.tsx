'use client';

export function ServiceBentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 px-8 md:px-32 max-w-screen-2xl mx-auto">
      {/* Neural Compute */}
      <div className="md:col-span-8 glass-card neon-glow p-6 group transition-all duration-500">
        <div className="flex flex-col md:flex-row gap-6 h-full">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 flex items-center justify-center bg-primary-container/10 border border-primary-container/30 text-primary-container">
                  <span className="material-symbols-outlined text-[32px]">psychology</span>
                </div>
                <h3 className="font-headline-md text-headline-md">Neural Compute</h3>
              </div>
              <p className="text-on-surface-variant mb-6 leading-relaxed">
                High-density GPU clusters optimized for transformer-based architectures and real-time inference. Scale your neural networks across our global mesh in seconds.
              </p>
              <div className="space-y-2 font-code-sm text-code-sm text-primary-container/80">
                <div className="flex justify-between border-b border-white/5 py-2">
                  <span>PEAK THROUGHPUT</span>
                  <span className="text-primary">1.2 PFLOPS / NODE</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-2">
                  <span>MEMORY FABRIC</span>
                  <span className="text-primary">HBM3e @ 4.8 TB/s</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>PRECISION</span>
                  <span className="text-primary">FP8 / FP16 Hybrid</span>
                </div>
              </div>
            </div>
            <button className="mt-6 self-start border border-primary-container text-primary-container px-6 py-4 font-label-caps text-label-caps hover:bg-primary-container hover:text-on-primary transition-all">
              PROVISION NODE
            </button>
          </div>
        </div>
      </div>

      {/* Cyber Security */}
      <div className="md:col-span-4 glass-card neon-glow p-6 flex flex-col justify-between group transition-all">
        <div>
          <div className="w-10 h-10 flex items-center justify-center bg-secondary/10 border border-secondary/30 text-secondary mb-6">
            <span className="material-symbols-outlined text-[24px]">shield_lock</span>
          </div>
          <h3 className="font-headline-md text-headline-md mb-3">Cyber Security</h3>
          <p className="text-on-surface-variant text-body-md mb-6">
            Quantum-resistant encryption layers for decentralized data storage and inter-node communication protocols.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 font-code-sm text-code-sm text-secondary">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              ZERO-TRUST ARCHITECTURE
            </li>
            <li className="flex items-center gap-2 font-code-sm text-code-sm text-secondary">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              AES-GCM 256 BIT ENCRYPTION
            </li>
            <li className="flex items-center gap-2 font-code-sm text-code-sm text-secondary">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              BIOMETRIC GATEWAYS
            </li>
          </ul>
        </div>
      </div>

      {/* Edge Intelligence */}
      <div className="md:col-span-4 glass-card neon-glow p-6 flex flex-col justify-between group transition-all">
        <div>
          <div className="w-10 h-10 flex items-center justify-center bg-primary-container/10 border border-primary-container/30 text-primary-container mb-6">
            <span className="material-symbols-outlined text-[24px]">settings_input_antenna</span>
          </div>
          <h3 className="font-headline-md text-headline-md mb-3">Edge Intelligence</h3>
          <p className="text-on-surface-variant text-body-md mb-6">
            Local processing at the source. Reduce latency and bandwidth costs by deploying smart protocols at the network edge.
          </p>
        </div>
        <div className="space-y-6">
          <div className="bg-surface-container-high p-4 border-l-2 border-primary-container">
            <div className="flex justify-between items-center mb-2">
              <span className="font-label-caps text-[10px] text-primary-container">BANDWIDTH SAVING</span>
              <span className="font-code-sm text-code-sm text-primary">88%</span>
            </div>
            <div className="w-full bg-white/5 h-1">
              <div className="bg-primary-container h-full" style={{ width: '88%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Status Section */}
      <div className="md:col-span-8 glass-card p-6 overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
            <div>
              <h3 className="font-headline-md text-headline-md">Global Grid Status</h3>
              <p className="text-on-surface-variant font-code-sm">REAL-TIME TELEMETRY FEED v4.2.0</p>
            </div>
            <div className="flex gap-6">
              <div className="text-right">
                <div className="text-primary-container font-display-lg text-[32px] leading-none">99.998%</div>
                <div className="font-label-caps text-[10px] text-on-surface-variant">AVERAGE UPTIME</div>
              </div>
              <div className="text-right">
                <div className="text-secondary font-display-lg text-[32px] leading-none">12ms</div>
                <div className="font-label-caps text-[10px] text-on-surface-variant">PEAK LATENCY</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="font-label-caps text-[10px] text-on-surface-variant mb-2">NORTH AMERICA</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_5px_#00f2ff]"></span>
                <span className="font-code-sm text-primary">OPERATIONAL</span>
              </div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="font-label-caps text-[10px] text-on-surface-variant mb-2">EUROPE-WEST</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_5px_#00f2ff]"></span>
                <span className="font-code-sm text-primary">OPERATIONAL</span>
              </div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="font-label-caps text-[10px] text-on-surface-variant mb-2">ASIA-PACIFIC</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_#ecb1ff] animate-pulse"></span>
                <span className="font-code-sm text-secondary">LOAD PEAK</span>
              </div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="font-label-caps text-[10px] text-on-surface-variant mb-2">AFRICA-CENTRAL</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_5px_#00f2ff]"></span>
                <span className="font-code-sm text-primary">OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
