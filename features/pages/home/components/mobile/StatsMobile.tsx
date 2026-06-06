'use client';

import { MOBILE_STATS } from '../../constants/home.constants';

export function StatsMobile() {
  return (
    <section className="grid grid-cols-2 gap-md mb-xl px-gutter">
      {MOBILE_STATS.map((stat) => (
        <div
          key={stat.label}
          className="glass-panel p-md rounded-lg flex flex-col items-center justify-center text-center hover:-translate-y-1 transition-transform duration-300"
        >
          <span
            className={`font-display text-display-lg-mobile text-glow mb-xs ${
              stat.color === 'primary' ? 'text-primary' : 'text-secondary-container'
            }`}
          >
            {stat.value}
          </span>
          <span className="font-mono text-label-caps text-on-surface-variant">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
