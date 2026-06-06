export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  status: 'active' | 'syncing';
  stats: {
    label: string;
    value: string;
  }[];
}
