export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  description: string;
  image: string;
  metrics: {
    label: string;
    value: string;
  }[];
  tags: string[];
}

export interface FeaturedCaseStudy extends CaseStudy {
  technicalDetails: string[];
  downloadUrl?: string;
}
