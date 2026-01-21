
import { Product, FAQItem } from './types';

export const COLORS = {
  primary: '#2563eb', // Blue
  secondary: '#0f172a', // Dark Slate/Black
  accent: '#3b82f6',
};

export const CONTACT_INFO = {
  phone: '+234 812 345 6789',
  whatsapp: 'https://wa.me/2348123456789',
  email: 'hello@marvorelstore.com',
  address: 'Aba, Abia State, Nigeria',
  instagram: 'https://instagram.com/marvorelstore',
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphones',
    price: 1850000,
    oldPrice: 1950000,
    description: 'The ultimate iPhone experience with the A17 Pro chip and a Pro camera system.',
    images: ['https://picsum.photos/seed/iphone15/800/800'],
    stockStatus: 'In Stock',
    features: ['Titanium design', 'Action button', '48MP Main camera', 'USB-C'],
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphones',
    price: 1650000,
    description: 'The powerhouse of AI and productivity with Galaxy AI features and built-in S Pen.',
    images: ['https://picsum.photos/seed/s24u/800/800'],
    stockStatus: 'In Stock',
    features: ['Galaxy AI', '200MP Camera', 'Snapdragon 8 Gen 3', 'Long-lasting battery'],
  },
  {
    id: '3',
    name: 'Apple AirPods Pro (2nd Gen)',
    category: 'Accessories',
    price: 350000,
    oldPrice: 380000,
    description: 'Re-engineered for even richer audio and up to 2x more Active Noise Cancellation.',
    images: ['https://picsum.photos/seed/airpods/800/800'],
    stockStatus: 'In Stock',
    features: ['H2 Chip', 'Adaptive Audio', 'Transparency Mode', 'MagSafe Charging'],
  },
  {
    id: '4',
    name: 'Power Bank 20,000mAh',
    category: 'Accessories',
    price: 45000,
    description: 'Fast charging high capacity power bank for all your devices.',
    images: ['https://picsum.photos/seed/powerbank/800/800'],
    stockStatus: 'Limited Stock',
    features: ['22.5W Fast Charging', 'LED Display', 'Dual USB ports', 'Compact design'],
  },
  {
    id: '5',
    name: 'Oraimo Watch 4 Plus',
    category: 'Smart Gadgets',
    price: 65000,
    description: 'Smart companion for your health and lifestyle with a large vivid display.',
    images: ['https://picsum.photos/seed/watch/800/800'],
    stockStatus: 'In Stock',
    features: ['BT Calling', 'Health Monitoring', '100+ Sport modes', 'Ip68 Waterproof'],
  },
  {
    id: '6',
    name: 'Used iPhone 12 (128GB)',
    category: 'Smartphones',
    price: 420000,
    isFairlyUsed: true,
    description: 'Clean fairly used iPhone 12 in excellent working condition. Tested and trusted.',
    images: ['https://picsum.photos/seed/iphone12/800/800'],
    stockStatus: 'In Stock',
    features: ['Grade A Condition', 'Face ID working', 'Original Battery', 'Unlocked'],
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does delivery take?",
    answer: "Delivery within Aba is usually same day. For orders across Nigeria, it takes 2-4 working days depending on your location."
  },
  {
    question: "Are your products genuine?",
    answer: "Yes, we prioritize authenticity. All our gadgets come from verified suppliers and carry warranty where applicable."
  },
  {
    question: "Do you offer pay on delivery?",
    answer: "We offer pay on delivery within Aba. For nationwide orders, payment must be confirmed before dispatch through our secure channels."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 48-hour return window for factory defects. Products must be in original packaging with all accessories."
  }
];
