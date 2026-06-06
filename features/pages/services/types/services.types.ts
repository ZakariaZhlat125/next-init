export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}
