/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Chicken' | 'Sandwiches' | 'Salads' | 'Sides' | 'Breakfast' | 'Drinks' | 'Treats';
  image: string;
  calories: number;
  featured?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  distance?: string;
  features: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cfa-sandwich',
    name: 'Chick-fil-A® Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned to perfection, freshly breaded, pressure cooked in 100% refined peanut oil and served on a toasted, buttered bun with dill pickle chips.',
    price: 5.85,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1606755962773-d323305163c6?auto=format&fit=crop&q=80&w=800',
    calories: 440,
    featured: true
  },
  {
    id: 'spicy-sandwich',
    name: 'Spicy Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned with a spicy blend of peppers, freshly breaded, pressure cooked in 100% refined peanut oil and served on a toasted, buttered bun with dill pickle chips.',
    price: 6.25,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
    calories: 460,
    featured: true
  },
  {
    id: 'nuggets-8',
    name: 'Chick-fil-A® Nuggets',
    description: 'Bite-sized pieces of boneless chicken breast, seasoned to perfection, freshly breaded and pressure cooked in 100% refined peanut oil.',
    price: 5.65,
    category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    calories: 250,
    featured: true
  },
  {
    id: 'waffle-fries',
    name: 'Chick-fil-A Waffle Potato Fries®',
    description: 'Waffle-cut potatoes cooked in canola oil until crispy outside and tender inside. Sprinkled with Sea Salt.',
    price: 2.85,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1573015084185-7205a3a74c1e?auto=format&fit=crop&q=80&w=800',
    calories: 420,
    featured: true
  },
  {
    id: 'lemonade',
    name: 'Chick-fil-A® Lemonade',
    description: 'Classic lemonade made with three simple ingredients: real lemon juice, cane sugar, and water.',
    price: 2.95,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1523413555809-0fb8a4a2c71c?auto=format&fit=crop&q=80&w=800',
    calories: 220,
    featured: true
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'loc-1',
    name: 'Chick-fil-A Main Street',
    address: '123 Main St, Atlanta, GA 30303',
    phone: '(404) 555-0123',
    hours: '6:00 AM - 10:00 PM',
    distance: '0.8 miles',
    features: ['Drive-thru', 'Mobile Ordering', 'Dine-in']
  },
  {
    id: 'loc-2',
    name: 'Chick-fil-A Peachtree',
    address: '456 Peachtree St, Atlanta, GA 30308',
    phone: '(404) 555-0456',
    hours: '6:30 AM - 10:00 PM',
    distance: '1.2 miles',
    features: ['Drive-thru', 'Mobile Ordering', 'Play Area']
  }
];
