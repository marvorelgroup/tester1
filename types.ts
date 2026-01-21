
export type Category = 'Smartphones' | 'Accessories' | 'Smart Gadgets' | 'Laptops';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  description: string;
  images: string[];
  stockStatus: 'In Stock' | 'Out of Stock' | 'Limited Stock';
  features: string[];
  isFairlyUsed?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
