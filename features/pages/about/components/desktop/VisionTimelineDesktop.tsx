'use client';

import { VISION_TIMELINE } from '../../constants/about.constants';

export function VisionTimelineDesktop() {
  const getStatusIcon = (status: 'deployed' | 'processing' | 'staged') => {
    switch (status) {
      case 'deployed':
        return { icon: 'check_circle', fill: true, text: 'DEPLOYED', color: 'text-primary' };
      case 'processing':
        return { icon: 'pending', fill: false, text: 'PROCESSING', color: 'text-secondary', animate: true };
      case 'staged':
        return { icon: 'lock_clock', fill: false, text: 'STAGED_FOR_2026', color: 'text-on-surface-variant' };
    }
  };

  const getColorClasses = (color: 'primary' | 'secondary' | 'tertiary') => {
    switch (color) {
      case 'primary':
        return 'hover:border-primary/50';
      case 'secondary':
        return 'border-secondary/20 hover:border-secondary/50';
      case 'tertiary':
        return 'opacity-60 hover:opacity-100';
    }
  };

  return (
    <section className="px-margin py-xl max-w-screen-2xl mx-auto">
      <div className="mb-lg">
        <h2 className="font-display text-display-lg mb-base">Vision Timeline</h2>
        <div className="h-1 w-24 bg-primary shadow-neon" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {VISION_TIMELINE.map((item) => {
          const statusInfo = getStatusIcon(item.status);
          const colorClasses = getColorClasses(item.color);

          return (
            <div key={item.year} className="relative group">
              <div className="absolute -top-6 -left-4 font-display text-[64px] text-primary/10 font-bold group-hover:text-primary/20 transition-colors">
                {item.year}
              </div>
              <div className={`glass-panel p-lg rounded-xl h-full flex flex-col transition-colors duration-500 ${colorClasses}`}>
                <span className={`font-mono text-label-caps mb-md ${
                  item.color === 'primary' ? 'text-primary' :
                  item.color === 'secondary' ? 'text-secondary' : 'text-on-surface-variant'
                }`}>
                  {item.phase}
                </span>
                <h4 className="font-display text-headline-md mb-md">{item.title}</h4>
                <p className="font-sans text-body-md text-on-surface-variant flex-grow">
                  {item.description}
                </p>
                <div className="mt-md flex items-center gap-xs">
                  <span
                    className={`material-symbols-outlined ${statusInfo.color} ${statusInfo.animate ? 'animate-pulse' : ''}`}
                    style={{ fontVariationSettings: statusInfo.fill ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {statusInfo.icon}
                  </span>
                  <span className={`font-mono text-code-sm ${statusInfo.color}`}>{statusInfo.text}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
