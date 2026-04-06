import { Product, Order, WarehouseItem, Parcel, User, Transaction } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air Pro Max Wireless Headphones',
    price: 129.00,
    originalPrice: 199.00,
    discount: 35,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    category: 'Electronics',
    description: 'High-fidelity audio with active noise cancellation. Premium build quality and comfort.',
    rating: 4.9,
    reviews: 1240,
    stock: 45,
    isTrending: true
  },
  {
    id: '2',
    name: 'Mechanical Gaming Keyboard RGB',
    price: 85.00,
    originalPrice: 110.00,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=600&fit=crop',
    category: 'Electronics',
    description: 'Tactile mechanical switches with customizable RGB lighting. Durable aluminum frame.',
    rating: 4.8,
    reviews: 850,
    stock: 120,
    isDeal: true
  },
  {
    id: '3',
    name: 'Oversized Heavyweight Hoodie',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop',
    category: 'Fashion',
    description: 'Premium 400GSM cotton hoodie with a relaxed fit. Perfect for streetwear style.',
    rating: 4.7,
    reviews: 560,
    stock: 200,
    isTrending: true
  },
  {
    id: '4',
    name: 'Smart Fitness Watch Series 7',
    price: 199.00,
    originalPrice: 249.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
    category: 'Gadgets',
    description: 'Track your health and fitness with advanced sensors. Long-lasting battery life.',
    rating: 4.6,
    reviews: 720,
    stock: 30,
    isDeal: true
  },
  {
    id: '5',
    name: 'Minimalist Leather Wallet',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop',
    category: 'Accessories',
    description: 'Genuine leather slim wallet with RFID protection. Holds up to 8 cards.',
    rating: 4.9,
    reviews: 1100,
    stock: 500
  },
  {
    id: '6',
    name: 'Portable Espresso Maker',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&h=600&fit=crop',
    category: 'Home & Living',
    description: 'Enjoy barista-quality espresso anywhere. Compact and easy to use.',
    rating: 4.5,
    reviews: 450,
    stock: 85,
    isTrending: true
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    price: 249.00,
    originalPrice: 299.00,
    discount: 16,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&h=600&fit=crop',
    category: 'Home & Living',
    description: 'Breathable mesh back with adjustable lumbar support. Ideal for long work hours.',
    rating: 4.7,
    reviews: 320,
    stock: 15
  },
  {
    id: '8',
    name: 'Noise Cancelling Earbuds',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
    category: 'Electronics',
    description: 'True wireless earbuds with deep bass and clear calls. IPX5 water resistance.',
    rating: 4.4,
    reviews: 980,
    stock: 150,
    isDeal: true
  }
];

export const MOCK_USER: User = {
  id: 'USR-001',
  name: 'Mustafa Raheel',
  email: 'mustafaraheel2304@gmail.com',
  role: 'user',
  balance: 1250.45,
  avatar: 'https://picsum.photos/seed/user/200/200'
};

export const MOCK_ADMIN: User = {
  id: 'ADM-001',
  name: 'Katune Admin',
  email: 'admin@getuni.com',
  role: 'admin',
  balance: 0,
  avatar: 'https://picsum.photos/seed/admin/200/200'
};

export const MOCK_USERS: User[] = [
  MOCK_USER,
  {
    id: 'USR-002',
    name: 'Jane Doe',
    email: 'jane@example.com',
    role: 'user',
    balance: 450.00,
    avatar: 'https://picsum.photos/seed/jane/200/200'
  },
  {
    id: 'USR-003',
    name: 'John Smith',
    email: 'john@example.com',
    role: 'user',
    balance: 89.50,
    avatar: 'https://picsum.photos/seed/john/200/200'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    date: '2024-03-15',
    total: 129.00,
    status: 'Warehouse',
    userEmail: 'mustafaraheel2304@gmail.com',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 1 }
    ]
  },
  {
    id: 'ORD-1002',
    date: '2024-03-18',
    total: 85.00,
    status: 'Purchased',
    userEmail: 'mustafaraheel2304@gmail.com',
    items: [
      { ...MOCK_PRODUCTS[1], quantity: 1 }
    ]
  },
  {
    id: 'ORD-1003',
    date: '2024-03-20',
    total: 45.00,
    status: 'Pending',
    userEmail: 'mustafaraheel2304@gmail.com',
    items: [
      { ...MOCK_PRODUCTS[2], quantity: 1 }
    ]
  }
];

export const MOCK_WAREHOUSE: WarehouseItem[] = [
  {
    id: 'WH-001',
    productId: '1',
    name: 'Air Pro Max Wireless Headphones',
    image: 'https://picsum.photos/seed/headphones/600/600',
    arrivalDate: '2024-03-16',
    qcStatus: 'Checked',
    qcImages: [
      'https://picsum.photos/seed/qc1/400/400',
      'https://picsum.photos/seed/qc2/400/400',
      'https://picsum.photos/seed/qc3/400/400'
    ]
  }
];

export const MOCK_PARCELS: Parcel[] = [
  {
    id: 'PRC-5001',
    date: '2024-03-10',
    shippingMethod: 'GD-EMS (Express)',
    cost: 45.20,
    status: 'Shipped',
    trackingNumber: 'EB123456789CN',
    items: [
      { ...MOCK_WAREHOUSE[0] }
    ]
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TX-001', type: 'Deposit', amount: 500, date: '2024-03-01', status: 'Completed' },
  { id: 'TX-002', type: 'Payment', amount: 129, date: '2024-03-15', status: 'Completed' },
  { id: 'TX-003', type: 'Deposit', amount: 1000, date: '2024-03-18', status: 'Completed' },
];
