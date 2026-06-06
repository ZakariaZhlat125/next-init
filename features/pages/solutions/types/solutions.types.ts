export interface Solution {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface DashboardMetric {
  label: string;
  value: string;
  change?: string;
}
