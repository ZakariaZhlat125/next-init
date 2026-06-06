'use client';

import { CAPABILITY_CARDS } from '../../constants/home.constants';

export function CapabilitiesDesktop() {
  const getColorClasses = (color: 'primary' | 'secondary' | 'tertiary') => {
    switch (color) {
      case 'primary':
        return {
          icon: 'text-primary bg-primary/10 border-primary/20 group-hover:shadow-neon',
          check: 'text-primary',
          hover: 'hover:border-primary/50',
        };
      case 'secondary':
        return {
          icon: 'text-secondary bg-secondary/10 border-secondary/20 group-hover:shadow-neon-secondary',
          check: 'text-secondary',
          hover: 'hover:border-secondary/50',
        };
      case 'tertiary':
        return {
          icon: 'text-tertiary-fixed-dim bg-tertiary-fixed-dim/10 border-tertiary-fixed-dim/20 group-hover:shadow-[0_0_15px_rgba(200,197,209,0.2)]',
          check: 'text-tertiary-fixed-dim',
          hover: 'hover:border-tertiary-fixed-dim/50',
        };
    }
  };

  return (
    <section className="max-w-[1280px] w-full px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-on-surface font-display text-headline-md mb-4 uppercase tracking-widest text-primary">
            Core Capabilities
          </h2>
          <p className="text-on-surface-variant font-sans text-body-lg">
            Our proprietary engine architecture leverages the latest in quantum computation and neural routing to provide unmatched scalability.
          </p>
        </div>
        <a className="text-primary flex items-center gap-2 hover:underline font-bold" href="#">
          View Full Specs
          <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CAPABILITY_CARDS.map((card) => {
          const colors = getColorClasses(card.color);
          return (
            <div
              key={card.id}
              className={`glass-panel p-8 rounded-xl flex flex-col gap-6 transition-all group ${colors.hover}`}
            >
              <div className={`size-14 rounded-lg flex items-center justify-center border ${colors.icon}`}>
                <span className="material-symbols-outlined text-3xl">{card.icon}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold font-display text-on-surface">{card.title}</h3>
                <p className="text-on-surface-variant font-sans text-body-md">{card.description}</p>
              </div>
              <ul className="space-y-2 mt-auto pt-4 border-t border-border-variant">
                {card.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-text-muted">
                    <span className={`material-symbols-outlined text-xs ${colors.check}`}>check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
