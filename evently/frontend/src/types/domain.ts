export type UserRole = "client" | "provider" | "admin";

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Provider = {
  id: string;
  businessName: string;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  startingPrice: number;
  imageUrl: string;
  specialties: string[];
};

export type PlannerInput = {
  eventType: string;
  eventDate: string;
  guestCount: number;
  location: string;
  budget: number;
  preferences: string;
};

export type EventPlan = {
  summary: string;
  budgetAllocation: { item: string; amount: number; note: string }[];
  checklist: string[];
  timeline: { time: string; task: string }[];
  recommendedProviders: string[];
};
