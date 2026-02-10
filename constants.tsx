
import { Product, UserRole, User, Category } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'XR-FSH-001',
    name: 'Silk Evening Gown',
    category: 'Fashion',
    price: 450,
    stock: 12,
    size: 'M',
    fabric: 'Pure Silk',
    brand: 'Xarrago Elite',
    image: 'https://picsum.photos/seed/gown/400/400'
  },
  {
    id: '2',
    sku: 'XR-COS-001',
    name: 'Midnight Velvet Lipstick',
    category: 'Cosmetics',
    price: 35,
    stock: 45,
    batchNumber: 'LOT-2024-X',
    expiryDate: '2026-12-31',
    image: 'https://picsum.photos/seed/lipstick/400/400'
  },
  {
    id: '3',
    sku: 'XR-FSH-002',
    name: 'Cashmere Cardigan',
    category: 'Fashion',
    price: 220,
    stock: 5,
    size: 'L',
    fabric: 'Cashmere',
    brand: 'Xarrago Essentials',
    image: 'https://picsum.photos/seed/sweater/400/400'
  },
  {
    id: '4',
    sku: 'XR-COS-002',
    name: 'Radiance Glow Serum',
    category: 'Cosmetics',
    price: 85,
    stock: 2,
    batchNumber: 'LOT-2024-Y',
    expiryDate: '2025-06-15',
    image: 'https://picsum.photos/seed/serum/400/400'
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Sarah Ahmed', role: UserRole.ADMIN, email: 'sarah@xarrago.com' },
  { id: 'u2', name: 'James Wilson', role: UserRole.CASHIER, email: 'james@xarrago.com' },
  { id: 'u3', name: 'Elena Rossi', role: UserRole.STORE_KEEPER, email: 'elena@xarrago.com' }
];

export const COLORS = {
  charcoal: '#1a1a1a',
  gold: '#d4af37',
  offWhite: '#f8fafc'
};
