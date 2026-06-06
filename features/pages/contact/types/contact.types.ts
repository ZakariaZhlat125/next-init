export interface ContactForm {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface NodeLocation {
  city: string;
  country: string;
  status: 'operational' | 'maintenance';
}
