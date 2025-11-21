import { Category } from './types';
import { Car, Home, Laptop, Briefcase, Wrench, Sofa, Shirt, LayoutGrid } from 'lucide-react';

export const CATEGORY_ICONS: Record<Category, any> = {
  [Category.ALL]: LayoutGrid,
  [Category.CARS]: Car,
  [Category.REAL_ESTATE]: Home,
  [Category.ELECTRONICS]: Laptop,
  [Category.JOBS]: Briefcase,
  [Category.SERVICES]: Wrench,
  [Category.FURNITURE]: Sofa,
  [Category.FASHION]: Shirt,
};

export const INITIAL_USERS = {
  seller: {
    id: 'u1',
    name: 'Ahmed Seller',
    email: 'ahmed@example.com',
    avatar: 'https://picsum.photos/seed/u1/50/50'
  },
  buyer: {
    id: 'u2',
    name: 'Sarah Buyer',
    email: 'sarah@example.com',
    avatar: 'https://picsum.photos/seed/u2/50/50'
  }
};

export const BANNER_ADS = [
  {
    id: 1,
    title: "Mega Car Sale!",
    description: "Get 0% financing on all 2023 models. Limited time offer.",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=500&q=60",
    cta: "Drive Now",
    color: "bg-red-600"
  },
  {
    id: 2,
    title: "Dream Home Loans",
    description: "Lowest mortgage rates in a decade. Apply today.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=60",
    cta: "Apply",
    color: "bg-blue-600"
  },
  {
    id: 3,
    title: "Tech Clearance",
    description: "Up to 70% off on laptops and smartphones.",
    image: "https://images.unsplash.com/photo-1531297461136-82af022f0b79?auto=format&fit=crop&w=500&q=60",
    cta: "Shop Tech",
    color: "bg-purple-600"
  },
  {
    id: 4,
    title: "We Are Hiring!",
    description: "Join our team of remote developers. Competitive salary.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=60",
    cta: "Apply Now",
    color: "bg-green-600"
  },
  {
    id: 5,
    title: "Luxury Furniture",
    description: "Transform your living room with our Italian collection.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=60",
    cta: "View Catalog",
    color: "bg-amber-600"
  },
  {
    id: 6,
    title: "Summer Fashion",
    description: "New arrivals are here. Buy 1 Get 1 Free on t-shirts.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=60",
    cta: "Shop Style",
    color: "bg-pink-600"
  },
  {
    id: 7,
    title: "Expert Plumbers",
    description: "Emergency repairs 24/7. No fix, no fee guarantee.",
    image: "https://images.unsplash.com/photo-1581244277943-fe4bac654479?auto=format&fit=crop&w=500&q=60",
    cta: "Call Now",
    color: "bg-cyan-600"
  },
  {
    id: 8,
    title: "Food Delivery",
    description: "Hungry? Get 50% off your first 3 orders.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=60",
    cta: "Order Food",
    color: "bg-orange-600"
  }
];
