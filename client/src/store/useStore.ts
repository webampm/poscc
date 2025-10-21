import { create } from 'zustand';

export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  thumbnail_url: string;
  design_template: string;
  design_areas: string;
  stock: number;
}

export interface Logo {
  id: number;
  name: string;
  file_url: string;
  width?: number;
  height?: number;
}

export interface CartItem {
  id?: number;
  product: Product;
  quantity: number;
  customDesign?: any;
  price: number;
}

interface Store {
  // Products
  products: Product[];
  selectedProduct: Product | null;
  categories: string[];
  currentCategory: string;
  searchQuery: string;

  // Cart
  cart: CartItem[];
  sessionId: string;

  // Logos
  logos: Logo[];

  // Actions
  setProducts: (products: Product[]) => void;
  setSelectedProduct: (product: Product | null) => void;
  setCategories: (categories: string[]) => void;
  setCurrentCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateCartItem: (id: number, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  setLogos: (logos: Logo[]) => void;
  addLogo: (logo: Logo) => void;
}

const generateSessionId = () => {
  return 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
};

export const useStore = create<Store>((set) => ({
  // Initial state
  products: [],
  selectedProduct: null,
  categories: [],
  currentCategory: '',
  searchQuery: '',
  cart: [],
  sessionId: generateSessionId(),
  logos: [],

  // Actions
  setProducts: (products) => set({ products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setCategories: (categories) => set({ categories }),
  setCurrentCategory: (category) => set({ currentCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  addToCart: (item) => set((state) => ({
    cart: [...state.cart, { ...item, id: Date.now() }],
  })),

  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter((item) => item.id !== id),
  })),

  updateCartItem: (id, updates) => set((state) => ({
    cart: state.cart.map((item) =>
      item.id === id ? { ...item, ...updates } : item
    ),
  })),

  clearCart: () => set({ cart: [] }),

  setLogos: (logos) => set({ logos }),
  addLogo: (logo) => set((state) => ({ logos: [...state.logos, logo] })),
}));
