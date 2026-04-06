import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, WarehouseItem, Parcel, User, Transaction } from '../types';
import { MOCK_ORDERS, MOCK_WAREHOUSE, MOCK_PARCELS, MOCK_USER, MOCK_ADMIN, MOCK_TRANSACTIONS, MOCK_USERS } from '../data/mockData';

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  warehouse: WarehouseItem[];
  parcels: Parcel[];
  transactions: Transaction[];
  users: User[];
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  user: User | null;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [warehouse, setWarehouse] = useState<WarehouseItem[]>(MOCK_WAREHOUSE);
  const [parcels, setParcels] = useState<Parcel[]>(MOCK_PARCELS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Product[]>([]);

  const login = (email: string, role: 'user' | 'admin') => {
    if (role === 'admin') {
      setUser(MOCK_ADMIN);
      setCurrentPage('admin-dashboard');
    } else {
      setUser(MOCK_USER);
      setCurrentPage('dashboard');
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const toggleFavorite = (product: Product) => {
    setFavorites(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      orders,
      warehouse,
      parcels,
      transactions,
      users,
      currentPage,
      setCurrentPage,
      selectedProduct,
      setSelectedProduct,
      user,
      login,
      logout,
      searchQuery,
      setSearchQuery,
      favorites,
      toggleFavorite
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
