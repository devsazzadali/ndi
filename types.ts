
export interface Module {
  id: string;
  title: string;
  lessons: number;
  description: string;
  isLocked: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  videoUrl: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  modules: Module[];
  isVisible: boolean;
  instructor: string;
}

export interface SiteSettings {
  whatsappNumber: string;
  facebookUrl: string;
  motivationTitle: string;
  motivationText: string;
  jobOpportunityText: string;
  agencyText: string;
  showJobSection: boolean;
  showAgencySection: boolean;
  showMotivationSection: boolean;
}

export type View = 'HOME' | 'DETAILS' | 'ADMIN' | 'AGENCY';
