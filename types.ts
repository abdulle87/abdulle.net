
export enum UserRole {
  ADMIN = 'ADMIN',
  CASHIER = 'CASHIER',
  STORE_KEEPER = 'STORE_KEEPER'
}

export type Category = 'Fashion' | 'Cosmetics';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  // Fashion specific
  size?: string;
  fabric?: string;
  brand?: string;
  // Cosmetics specific
  batchNumber?: string;
  expiryDate?: string;
  image: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Sale {
  id: string;
  date: string;
  items: SaleItem[];
  total: number;
  cashierId: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}
