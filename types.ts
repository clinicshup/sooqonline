export enum Category {
  ALL = 'All',
  CARS = 'Cars',
  REAL_ESTATE = 'Real Estate',
  ELECTRONICS = 'Electronics',
  JOBS = 'Jobs',
  SERVICES = 'Services',
  FURNITURE = 'Furniture',
  FASHION = 'Fashion'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Ad {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: Category;
  images: string[];
  sellerId: string;
  sellerName: string;
  location: string;
  postedAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  adId: string;
}

export interface ChatSession {
  adId: string;
  partnerId: string;
  partnerName: string;
  messages: Message[];
}