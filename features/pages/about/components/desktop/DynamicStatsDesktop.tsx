'use client';

import { DYNAMIC_STATS } from '../../constants/about.constants';

export function DynamicStatsDesktop() {
  return (
    <section className="px-margin py-xl bg-surface-container-lowest/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-xl">
        {DYNAMIC_STATS.map((stat) => (
          <div key={stat.id} className="text-center">
            <div className="font-display text-display-lg text-primary mb-xs">
              {stat.value}{stat.suffix}
            </div>
            <div className="font-mono text-label-caps opacity-60">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
