export interface Buyer {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: 'apartment' | 'villa' | 'plot' | 'commercial';
  bhk?: '1BHK' | '2BHK' | '3BHK' | '4BHK' | '5BHK+';
  budgetMin: number;
  budgetMax: number;
  timeline: 'immediate' | '1-3months' | '3-6months' | '6-12months' | 'flexible';
  status: 'new' | 'contacted' | 'interested' | 'not-interested' | 'closed';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  ownerId?: string;
}

export interface BuyerFormData {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: 'apartment' | 'villa' | 'plot' | 'commercial';
  bhk?: '1BHK' | '2BHK' | '3BHK' | '4BHK' | '5BHK+';
  budgetMin: string;
  budgetMax: string;
  timeline: 'immediate' | '1-3months' | '3-6months' | '6-12months' | 'flexible';
  status: 'new' | 'contacted' | 'interested' | 'not-interested' | 'closed';
  notes?: string;
}

export interface BuyerFilters {
  city?: string;
  propertyType?: string;
  status?: string;
  timeline?: string;
  search?: string;
}