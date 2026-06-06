import { MissionStatus, VisionTimelineItem } from '../types/about.types';

export const MISSION_STATUSES: MissionStatus[] = [
  { label: 'System Integrity', value: '99.98%', status: 'active' },
  { label: 'Node Connectivity', value: '85%', status: 'syncing' },
];

export const VISION_TIMELINE: VisionTimelineItem[] = [
  {
    year: '01',
    title: 'The Singularity Engine',
    description: 'Launching our proprietary core that facilitates seamless cross-chain communication with sub-millisecond latency.',
    phase: 'PHASE_INITIATION',
    status: 'deployed',
    color: 'primary',
  },
  {
    year: '02',
    title: 'Neural Interface V1',
    description: 'Introduction of AI-driven smart contracts that self-optimize based on real-time network congestion and gas market dynamics.',
    phase: 'PHASE_EXPANSION',
    status: 'processing',
    color: 'secondary',
  },
  {
    year: '03',
    title: 'The Global Ledger',
    description: 'Achieving a truly borderless financial ecosystem where liquidity is universal and identities are sovereign.',
    phase: 'PHASE_OMNIPRESENCE',
    status: 'staged',
    color: 'tertiary',
  },
];

export const DYNAMIC_STATS = [
  { id: 'stat-1', value: 128, label: 'NODES_ONLINE', suffix: '' },
  { id: 'stat-2', value: 0.04, label: 'AVG_LATENCY_MS', suffix: '' },
  { id: 'stat-3', value: 14, label: 'TPS_PEAK', suffix: 'k' },
  { id: 'stat-4', value: '∞', label: 'SCALABILITY', suffix: '' },
];
