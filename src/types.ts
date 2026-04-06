export type OrderStatus = 'Pending' | 'Purchased' | 'Warehouse' | 'Parcel' | 'Shipped';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  stock: number;
  isTrending?: boolean;
  isDeal?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  date: string;
  total: number;
  trackingNumber?: string;
  userEmail: string;
}

export interface WarehouseItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  arrivalDate: string;
  qcStatus: 'Checked' | 'Pending' | 'Rejected';
  qcImages: string[];
}

export interface Parcel {
  id: string;
  items: WarehouseItem[];
  shippingMethod: string;
  cost: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  trackingNumber: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  balance: number;
}

export interface Transaction {
  id: string;
  type: 'Deposit' | 'Withdraw' | 'Payment';
  amount: number;
  date: string;
  status: 'Completed' | 'Pending';
}
