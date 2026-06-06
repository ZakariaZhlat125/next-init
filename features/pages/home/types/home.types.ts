export interface HeroStat {
  label: string;
  value: string;
  color: 'primary' | 'secondary' | 'tertiary';
}

export interface CapabilityCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: 'primary' | 'secondary' | 'tertiary';
}

export interface TerminalLine {
  type: 'comment' | 'output' | 'status';
  content: string;
}

export interface NodeStatus {
  name: string;
  status: 'active' | 'stable' | 'syncing';
}

export interface StatItem {
  value: string;
  label: string;
  color: 'primary' | 'secondary';
}
