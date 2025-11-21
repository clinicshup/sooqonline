import { Ad, Category } from '../types';

export const MOCK_ADS: Ad[] = [
  {
    id: '1',
    title: '2020 Toyota Camry - Excellent Condition',
    description: 'Well maintained Toyota Camry, white color, low mileage (45,000km). Full service history available. No accidents. Perfect for city driving and long commutes.',
    price: 25000,
    currency: 'USD',
    category: Category.CARS,
    images: ['https://picsum.photos/seed/car1/600/400'],
    sellerId: 'u1',
    sellerName: 'Ahmed Seller',
    location: 'Dubai, UAE',
    postedAt: new Date('2023-10-25T10:00:00')
  },
  {
    id: '2',
    title: 'Modern 2BHK Apartment in Downtown',
    description: 'Spacious 2 bedroom hall kitchen apartment with a great view. Close to metro station. Gym and pool access included. Available immediately.',
    price: 1500,
    currency: 'USD/mo',
    category: Category.REAL_ESTATE,
    images: ['https://picsum.photos/seed/apt1/600/400'],
    sellerId: 'u3',
    sellerName: 'Real Estate Pro',
    location: 'New York, USA',
    postedAt: new Date('2023-10-26T14:30:00')
  },
  {
    id: '3',
    title: 'MacBook Pro M1 16GB RAM',
    description: 'Barely used MacBook Pro with M1 chip. 512GB SSD. Space Grey. Comes with original box and charger. Battery health 98%.',
    price: 1200,
    currency: 'USD',
    category: Category.ELECTRONICS,
    images: ['https://picsum.photos/seed/mac1/600/400'],
    sellerId: 'u1',
    sellerName: 'Ahmed Seller',
    location: 'London, UK',
    postedAt: new Date('2023-10-27T09:15:00')
  },
  {
    id: '4',
    title: 'Professional Plumbing Services',
    description: 'Expert plumbing services for home and office. Leak repairs, pipe installation, and maintenance. 24/7 availability.',
    price: 50,
    currency: 'USD/hr',
    category: Category.SERVICES,
    images: ['https://picsum.photos/seed/plumber/600/400'],
    sellerId: 'u4',
    sellerName: 'Quick Fix Services',
    location: 'Toronto, Canada',
    postedAt: new Date('2023-10-28T11:00:00')
  }
];