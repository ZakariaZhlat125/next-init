'use client';

interface CapabilityCard {
  icon: string;
  title: string;
  description: string;
  features: string[];
  gradient: 'cyan' | 'purple' | 'tertiary';
}

const capabilities: CapabilityCard[] = [
  {
    icon: 'memory',
    title: 'Neural Processing Unit',
    description:
      'Custom ASIC architecture designed specifically for large-scale synaptic computation and predictive modeling with sub-millisecond latency.',
    features: ['512 TFLOPS performance', 'Dynamic load balancing'],
    gradient: 'cyan',
  },
  {
    icon: 'shield_locked',
    title: 'Quantum Security',
    description:
      'End-to-end post-quantum cryptographic layers protecting your data against future decryption technologies and zero-day threats.',
    features: ['Lattice-based encryption', 'Real-time threat detection'],
    gradient: 'purple',
  },
  {
    icon: 'hub',
    title: 'Universal API',
    description:
      'Unified interface for multi-cloud environments, supporting gRPC, GraphQL, and REST with automatic documentation generation.',
    features: ['Cross-origin federation', 'Edge-native routing'],
    gradient: 'tertiary',
  },
];

const gradientCardClasses: Record<CapabilityCard['gradient'], string> = {
  cyan: 'border-primary-container/50 hover:neon-glow-cyan',
  purple: 'border-secondary/50 hover:shadow-[0_0_15px_rgba(236,177,255,0.2)]',
  tertiary: 'border-tertiary-fixed-dim/50 hover:shadow-[0_0_15px_rgba(200,197,209,0.2)]',
};

const iconWrapperClasses: Record<CapabilityCard['gradient'], string> = {
  cyan: 'size-14 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container border border-primary-container/20 group-hover:neon-glow-cyan',
  purple: 'size-14 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 group-hover:shadow-[0_0_15px_rgba(236,177,255,0.2)]',
  tertiary: 'size-14 rounded-lg bg-tertiary-fixed-dim/10 flex items-center justify-center text-tertiary-fixed-dim border border-tertiary-fixed-dim/20 group-hover:shadow-[0_0_15px_rgba(200,197,209,0.2)]',
};

const featureIconClasses: Record<CapabilityCard['gradient'], string> = {
  cyan: 'text-primary-container',
  purple: 'text-secondary',
  tertiary: 'text-tertiary-fixed-dim',
};

export function CapabilitiesGrid() {
  return (
    <section className="max-w-7xl w-full px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-on-surface font-headline-md mb-4 uppercase tracking-widest text-primary-container">
            Core Capabilities
          </h2>
          <p className="text-on-surface-variant font-body-lg">
            Our proprietary engine architecture leverages the latest in quantum computation and neural routing to provide unmatched scalability.
          </p>
        </div>
        <a className="text-primary-container flex items-center gap-2 hover:underline font-bold" href="#">
          View Full Specs <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {capabilities.map((capability) => (
          <div
            key={capability.title}
            className={`glass-panel p-8 rounded-xl flex flex-col gap-6 transition-all group ${gradientCardClasses[capability.gradient]}`}
          >
            <div className={iconWrapperClasses[capability.gradient]}>
              <span className="material-symbols-outlined text-3xl" data-weight="fill">
                {capability.icon}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold font-headline-md text-on-surface">{capability.title}</h3>
              <p className="text-on-surface-variant font-body-md">{capability.description}</p>
            </div>

            <ul className="space-y-2 mt-auto pt-4 border-t border-outline-variant">
              {capability.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-outline">
                  <span className={`material-symbols-outlined text-xs ${featureIconClasses[capability.gradient]}`}>
                    check_circle
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
