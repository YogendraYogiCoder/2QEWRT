import type { AppUser, Campaign, CampaignTask } from "./types";
import { placeholderImages } from "./placeholder-images";

export const mockUsers: AppUser[] = [
  {
    uid: "admin-user-id",
    email: "admin@adsphere.com",
    role: "admin",
    displayName: "Jane Doe",
    profileImageURL: placeholderImages.find(p => p.id === 'profile-1')?.imageUrl,
  },
  {
    uid: "brand-user-id",
    email: "contact@stellar-goods.com",
    role: "brand",
    displayName: "John Smith",
    profileImageURL: placeholderImages.find(p => p.id === 'profile-2')?.imageUrl,
  },
  {
    uid: "influencer-user-id-1",
    email: "alex@creator.com",
    role: "influencer",
    displayName: "Alex Ray",
    profileImageURL: placeholderImages.find(p => p.id === 'profile-3')?.imageUrl,
    socials: {
      instagram: "alexray",
      youtube: "alexrayvlogs",
    },
    followers: {
      instagram: 120000,
      youtube: 75000,
    },
    audience: {
      ageRange: "18-24",
      gender: "60% Female",
      location: "USA",
    }
  },
  {
    uid: "influencer-user-id-2",
    email: "maria@style.com",
    role: "influencer",
    displayName: "Maria Garcia",
    profileImageURL: placeholderImages.find(p => p.id === 'profile-4')?.imageUrl,
    socials: {
      tiktok: "mariastyle",
      instagram: "mariastyle",
    },
    followers: {
        tiktok: 500000,
        instagram: 250000,
    },
    audience: {
      ageRange: "16-22",
      gender: "75% Female",
      location: "Europe",
    }
  },
   {
    uid: "influencer-user-id-3",
    email: "chen@food.com",
    role: "influencer",
    displayName: "Chen Wei",
    profileImageURL: placeholderImages.find(p => p.id === 'profile-5')?.imageUrl,
    socials: {
      youtube: "foodwithchen",
      instagram: "chenwei_eats",
    },
    followers: {
        youtube: 300000,
        instagram: 180000,
    },
    audience: {
      ageRange: "25-35",
      gender: "55% Male",
      location: "Asia",
    }
  },
];

export const mockCampaigns: Campaign[] = [
  {
    id: "campaign-1",
    brandId: "brand-user-id",
    brandName: "Stellar Goods",
    brandLogoUrl: "/stellar-logo.png",
    title: "Launch of the New 'Nova' Sneaker",
    description: "We are looking for energetic influencers to showcase our new line of eco-friendly sneakers. The campaign involves creating a series of posts and a short video.",
    budget: 5000,
    status: "active",
    targetAudience: {
      age: "18-30",
      gender: "Any",
      interests: ["fashion", "sustainability", "fitness"],
    },
    deliverables: ["2 Instagram Posts", "1 Instagram Story", "1 TikTok Video"],
    imageUrl: placeholderImages.find(p => p.id === 'campaign-1')?.imageUrl,
  },
  {
    id: "campaign-2",
    brandId: "brand-user-id",
    brandName: "GlowUp Cosmetics",
    brandLogoUrl: "/glowup-logo.png",
    title: "Summer Radiance Skincare",
    description: "Promote our new line of summer-ready skincare products. We want authentic reviews and tutorials.",
    budget: 7500,
    status: "active",
    targetAudience: {
      age: "22-40",
      gender: "Female",
      interests: ["beauty", "skincare", "wellness"],
    },
    deliverables: ["1 YouTube Review Video", "3 Instagram Stories"],
    imageUrl: placeholderImages.find(p => p.id === 'campaign-2')?.imageUrl,
  },
  {
    id: "campaign-3",
    brandId: "brand-user-id",
    brandName: "TechSphere",
    brandLogoUrl: "/techsphere-logo.png",
    title: "The Future is Now: SmartWatch Pro",
    description: "We need tech-savvy influencers to unbox and review our latest SmartWatch Pro. Focus on features and daily usability.",
    budget: 10000,
    status: "completed",
    targetAudience: {
      age: "25-45",
      gender: "Any",
      interests: ["technology", "gadgets", "productivity"],
    },
    deliverables: ["1 Unboxing YouTube Video", "1 Twitter Thread"],
    imageUrl: placeholderImages.find(p => p.id === 'campaign-3')?.imageUrl,
  },
];

export const mockTasks: CampaignTask[] = [
    { id: 'task-1', title: 'Instagram Post #1', status: 'approved', submissionUrl: 'https://instagram.com/p/123' },
    { id: 'task-2', title: 'Instagram Post #2', status: 'submitted', submissionUrl: 'https://instagram.com/p/456' },
    { id: 'task-3', title: 'TikTok Video', status: 'pending' },
];
