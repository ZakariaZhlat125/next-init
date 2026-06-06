'use client';

import { TerminalDisplay } from './TerminalDisplay';

export function HeroSection() {
  return (
    <section className="max-w-7xl w-full px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-container/30 bg-primary-container/10 text-primary-container w-fit">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            <span className="text-label-caps uppercase">Protocol v4.0 Active</span>
          </div>

          <h1 className="text-on-surface font-display-lg neon-text-cyan">
            Architecting the <br />
            <span className="text-primary-container">Neural Future</span>
          </h1>

          <p className="text-on-surface-variant font-body-lg max-w-xl">
            Experience the Neon Protocol. Deploy glassmorphic terminal interfaces with real-time telemetry and 3D network clusters for hyper-scale operations.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <button className="flex min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary-container text-on-primary-container text-base font-bold transition-all hover:scale-105 neon-glow-cyan">
            Initialize Protocol
          </button>
          <button className="flex min-w-40 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 border border-outline-variant bg-surface-container-low text-on-surface text-base font-bold hover:bg-surface-container-high transition-all">
            View Documentation
          </button>
        </div>

        <div className="flex gap-8 border-t border-outline-variant pt-8">
          <div className="flex flex-col">
            <span className="text-primary-container font-code-sm uppercase tracking-widest">Latency</span>
            <span className="text-2xl font-bold font-headline-md">0.002ms</span>
          </div>
          <div className="flex flex-col">
            <span className="text-secondary font-code-sm uppercase tracking-widest">Entropy</span>
            <span className="text-2xl font-bold font-headline-md">99.99%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-primary-fixed-dim font-code-sm uppercase tracking-widest">Throughput</span>
            <span className="text-2xl font-bold font-headline-md">128 GB/s</span>
          </div>
        </div>
      </div>

      <TerminalDisplay />
    </section>
  );
}
