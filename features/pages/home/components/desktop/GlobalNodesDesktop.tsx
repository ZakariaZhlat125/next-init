'use client';

import { NODE_STATUSES } from '../../constants/home.constants';

export function GlobalNodesDesktop() {
  return (
    <section className="w-full bg-surface-container-lowest/50 py-20 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 10% 20%, #00dbe7 0%, transparent 40%)',
        }}
      />
      <div className="max-w-[1280px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden glass-panel border border-white/5 aspect-video">
          <div className="absolute inset-0 grayscale contrast-125 opacity-40 mix-blend-overlay bg-gradient-to-br from-primary/20 to-secondary/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary opacity-20 size-12" />
              <div className="size-6 rounded-full bg-primary shadow-neon relative z-10" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-lg text-xs font-mono border border-white/10">
            COORD: 37.7749° N, 122.4194° W
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-on-surface font-display text-headline-md leading-tight">
            Global Node Presence
          </h2>
          <p className="text-on-surface-variant font-sans text-body-lg">
            The Neon Protocol operates across 24 localized edge nodes, ensuring consistent performance for distributed neural networks regardless of geographic constraints.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {NODE_STATUSES.map((node) => (
              <div
                key={node.name}
                className="p-4 rounded-lg bg-surface-container flex items-center gap-3 border border-border-variant"
              >
                <div className="size-2 rounded-full bg-green-400" />
                <span className="text-sm font-medium">{node.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
