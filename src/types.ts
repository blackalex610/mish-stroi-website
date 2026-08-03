export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  iconName: string;
  priceStart: string;
  unit: string;
  category: 'roof' | 'gutters' | 'waterproofing' | 'carpentry' | 'tiles';
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  avatarUrl?: string;
  rating: number;
  date: string;
  location: string;
  serviceUsed: string;
  text: string;
  verified: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  category: string;
  beforeImg: string;
  afterImg: string;
  duration: string;
  areaSqM: number;
  description: string;
  materialsUsed: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface InspectionFormData {
  fullName: string;
  phone: string;
  location: string;
  serviceNeeded: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  address: string;
}

export interface CalculationState {
  serviceType: string;
  areaSqM: number;
  materialType: string;
  gutterLengthM: number;
  hasChimneyFlashings: boolean;
  hasDormerWindows: boolean;
  needsDemolition: boolean;
  urgency: 'normal' | 'urgent';
}
