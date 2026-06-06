import { HeroStat, CapabilityCard, TerminalLine, NodeStatus, StatItem } from '../types/home.types';

export const HERO_STATS: HeroStat[] = [
  { label: 'Latency', value: '0.002ms', color: 'primary' },
  { label: 'Entropy', value: '99.99%', color: 'secondary' },
  { label: 'Throughput', value: '128 GB/s', color: 'tertiary' },
];

export const MOBILE_STATS: StatItem[] = [
  { value: '99.9%', label: 'UPTIME', color: 'primary' },
  { value: '0.2ms', label: 'LATENCY', color: 'secondary' },
  { value: '10k+', label: 'NODES', color: 'primary' },
  { value: '256', label: 'ENCRYPTION', color: 'secondary' },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'npu',
    icon: 'memory',
    title: 'Neural Processing Unit',
    description: 'Custom ASIC architecture designed specifically for large-scale synaptic computation and predictive modeling with sub-millisecond latency.',
    features: ['512 TFLOPS performance', 'Dynamic load balancing'],
    color: 'primary',
  },
  {
    id: 'security',
    icon: 'shield_locked',
    title: 'Quantum Security',
    description: 'End-to-end post-quantum cryptographic layers protecting your data against future decryption technologies and zero-day threats.',
    features: ['Lattice-based encryption', 'Real-time threat detection'],
    color: 'secondary',
  },
  {
    id: 'api',
    icon: 'hub',
    title: 'Universal API',
    description: 'Unified interface for multi-cloud environments, supporting gRPC, GraphQL, and REST with automatic documentation generation.',
    features: ['Cross-origin federation', 'Edge-native routing'],
    color: 'tertiary',
  },
];

export const TERMINAL_LINES: TerminalLine[] = [
  { type: 'comment', content: '# Initializing Neural Cluster...' },
  { type: 'output', content: '> System status: OPTIMAL' },
  { type: 'output', content: '> Encryption: QUANTUM_LEVEL_7' },
  { type: 'output', content: '> Node connection: SYDNEY_UPLINK_STABLE' },
];

export const NODE_STATUSES: NodeStatus[] = [
  { name: 'EMEA Cluster Active', status: 'active' },
  { name: 'APAC Grid Stable', status: 'stable' },
];

export const NAV_LINKS = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Architecture', href: '/services' },
  { label: 'API', href: '/api' },
  { label: 'Pricing', href: '/pricing' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Status', href: '/status' },
  { label: 'Contact', href: '/contact' },
];
