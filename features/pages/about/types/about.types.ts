export interface AboutSection {
  id: string;
  title: string;
  description: string;
}

export interface MissionStatus {
  label: string;
  value: string;
  status: 'active' | 'syncing' | 'pending';
}

export interface VisionTimelineItem {
  year: string;
  title: string;
  description: string;
  phase: string;
  status: 'deployed' | 'processing' | 'staged';
  color: 'primary' | 'secondary' | 'tertiary';
}

export interface DynamicStat {
  id: string;
  value: number | string;
  label: string;
  suffix: string;
}
