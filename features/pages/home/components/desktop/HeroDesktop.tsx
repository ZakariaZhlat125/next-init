'use client';

import { HERO_STATS, TERMINAL_LINES } from '../../constants/home.constants';

export function HeroDesktop() {
  return (
    <section className="max-w-[1280px] w-full px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary w-fit">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            <span className="text-label-caps uppercase font-mono">Protocol v4.0 Active</span>
          </div>
          <h1 className="text-on-surface font-display text-display-lg neon-text-cyan">
            Architecting the <br />
            <span className="text-primary">Neural Future</span>
          </h1>
          <p className="text-on-surface-variant font-sans text-body-lg max-w-xl">
            Experience the Neon Protocol. Deploy glassmorphic terminal interfaces with real-time telemetry and 3D network clusters for hyper-scale operations.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-on-primary text-base font-bold transition-all hover:scale-105 shadow-neon">
            Initialize Protocol
          </button>
          <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 border border-border-variant bg-surface-container-low text-on-surface text-base font-bold hover:bg-surface-container-high transition-all">
            View Documentation
          </button>
        </div>
        <div className="flex gap-8 border-t border-border-variant pt-8">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className={`font-mono uppercase tracking-widest text-code-sm ${
                stat.color === 'primary' ? 'text-primary' : 
                stat.color === 'secondary' ? 'text-secondary' : 'text-primary/80'
              }`}>
                {stat.label}
              </span>
              <span className="text-2xl font-bold font-display">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Glass Terminal Interface */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
        <div className="relative glass-panel rounded-xl overflow-hidden border border-white/10 flex flex-col aspect-video lg:aspect-square">
          <div className="bg-surface-container-highest/50 px-4 py-2 border-b border-white/5 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="size-2.5 rounded-full bg-red-500/50" />
              <div className="size-2.5 rounded-full bg-yellow-500/50" />
              <div className="size-2.5 rounded-full bg-green-500/50" />
            </div>
            <span className="text-label-caps text-on-surface-variant font-mono">nexus_terminal_v4.exe</span>
            <span className="material-symbols-outlined text-sm text-text-muted">settings</span>
          </div>
          <div className="flex-1 p-6 font-mono text-code-sm text-primary/80 terminal-scroll overflow-y-auto space-y-4">
            <div className="space-y-1">
              {TERMINAL_LINES.map((line, index) => (
                <p key={index} className={line.type === 'comment' ? 'text-secondary' : ''}>
                  {line.content}
                </p>
              ))}
            </div>
            <div className="w-full h-48 bg-surface-container-lowest rounded-lg border border-primary/20 relative overflow-hidden">
              <div className="absolute bottom-2 left-2 flex gap-1 items-end h-8">
                <div className="w-1 bg-primary/60 h-4 animate-pulse" />
                <div className="w-1 bg-primary/60 h-6" />
                <div className="w-1 bg-primary/60 h-3 animate-pulse" />
                <div className="w-1 bg-primary/60 h-5" />
                <div className="w-1 bg-primary/60 h-7 animate-pulse delay-75" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 rounded border border-white/10">
                <p className="text-[10px] uppercase text-text-muted">Memory Heap</p>
                <p className="text-lg font-bold text-on-surface">4.82 TB</p>
              </div>
              <div className="p-3 bg-white/5 rounded border border-white/10">
                <p className="text-[10px] uppercase text-text-muted">Thread Count</p>
                <p className="text-lg font-bold text-on-surface">16,384</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
