
export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Shop {
  id: string;
  name: string;
  category: string;
  floor: number;
  description: string;
  logoUrl: string;
  createdAt: string;
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export type ViewState = 'DASHBOARD' | 'SHOPS' | 'PRODUCTS' | 'MARKETPLACE' | 'ORDERS' | 'LOGIN';
