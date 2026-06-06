'use client';

import { CAPABILITY_CARDS } from '../../constants/home.constants';

export function CapabilitiesMobile() {
  return (
    <section className="mb-xl px-gutter">
      <div className="flex flex-col items-center mb-lg text-center">
        <h2 className="font-display text-headline-md text-on-surface mb-2">Core Capabilities</h2>
        <p className="font-sans text-body-md text-on-surface-variant max-w-2xl">
          Modular tools designed for the next iteration of the web.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-md">
        {/* Large Card - NPU */}
        <div className="glass-panel p-md rounded-xl flex flex-col justify-between group hover:shadow-neon transition-all duration-300 relative overflow-hidden min-h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0" />
          <div className="z-10 relative">
            <span className="material-symbols-outlined text-primary text-3xl mb-4 bg-primary/10 p-2 rounded-lg inline-block border border-primary/20">
              memory
            </span>
            <h3 className="font-display text-headline-md text-on-surface mb-2">Neural Processing Unit</h3>
            <p className="font-sans text-body-md text-on-surface-variant max-w-md">
              Offload complex computations to our distributed edge network. Experience zero-latency data processing powered by advanced AI algorithms.
            </p>
          </div>
        </div>

        {/* Security Card */}
        <div className="glass-panel p-md rounded-xl flex flex-col justify-between group hover:shadow-neon-secondary transition-all duration-300 min-h-[300px]">
          <div>
            <span className="material-symbols-outlined text-secondary-container text-3xl mb-4 bg-secondary-container/10 p-2 rounded-lg inline-block border border-secondary-container/20">
              security
            </span>
            <h3 className="font-display text-[20px] text-on-surface mb-2 leading-tight">Quantum Security</h3>
            <p className="font-sans text-body-md text-on-surface-variant text-sm">
              Post-quantum cryptography protocols ensure your data remains impenetrable to future threats.
            </p>
          </div>
          <button className="text-secondary-container font-mono text-label-caps mt-4 flex items-center gap-1 group-hover:gap-2 transition-all w-fit">
            DETAILS <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* API Card */}
        <div className="glass-panel p-md rounded-xl flex flex-col justify-between group hover:shadow-neon transition-all duration-300 min-h-[300px]">
          <div>
            <span className="material-symbols-outlined text-primary text-3xl mb-4 bg-primary/10 p-2 rounded-lg inline-block border border-primary/20">
              api
            </span>
            <h3 className="font-display text-[20px] text-on-surface mb-2 leading-tight">Universal API</h3>
            <p className="font-sans text-body-md text-on-surface-variant text-sm">
              A single GraphQL endpoint to connect all your legacy and modern services seamlessly.
            </p>
          </div>
          <button className="text-primary font-mono text-label-caps mt-4 flex items-center gap-1 group-hover:gap-2 transition-all w-fit">
            DOCS <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Telemetry Card */}
        <div className="glass-panel p-md rounded-xl flex flex-row items-center justify-between group hover:shadow-neon transition-all duration-300 overflow-hidden relative">
          <div className="z-10 w-2/3">
            <span className="material-symbols-outlined text-primary text-3xl mb-4 bg-primary/10 p-2 rounded-lg inline-block border border-primary/20">
              analytics
            </span>
            <h3 className="font-display text-[20px] text-on-surface mb-2">Real-time Telemetry</h3>
            <p className="font-sans text-body-md text-on-surface-variant text-sm max-w-sm">
              Monitor system health, traffic spikes, and anomaly detection through our immersive holographic dashboard interface.
            </p>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-primary/20 to-transparent flex items-center justify-end pr-md">
            <div className="w-16 h-16 rounded-full border-4 border-t-primary border-r-primary border-b-primary/20 border-l-primary/20 animate-spin" />
          </div>
        </div>
      </div>
    </section>
  );
}
