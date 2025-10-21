export type UserRole = "admin" | "brand" | "influencer";

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
  displayName: string;
  profileImageURL?: string;
  socials?: {
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    twitter?: string;
  };
  followers?: {
    instagram?: number;
    youtube?: number;
    tiktok?: number;
    twitter?: number;
  };
  audience?: {
    ageRange?: string;
    gender?: string;
    location?: string;
  }
}

export interface Campaign {
  id: string;
  brandId: string;
  brandName: string;
  brandLogoUrl?: string;
  title: string;
  description: string;
  budget: number;
  status: "active" | "completed" | "pending";
  targetAudience: {
    age: string;
    gender: string;
    interests: string[];
  };
  deliverables: string[];
  imageUrl?: string;
}

export interface Proposal {
  id: string;
  campaignId: string;
  brandId: string;
  influencerId: string;
  status: "pending" | "accepted" | "declined" | "applied";
}

export interface CampaignTask {
    id: string;
    title: string;
    status: 'pending' | 'submitted' | 'approved' | 'revision';
    submissionUrl?: string;
}
