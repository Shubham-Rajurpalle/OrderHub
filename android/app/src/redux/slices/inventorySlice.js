import { createSlice } from '@reduxjs/toolkit';

const demoProducts = [
  {
    id: '1',
    name: 'iPhone 14',
    description: 'Latest Apple smartphone with advanced features',
    price: 79999,
    stock: 25,
    minStock: 5,
    category: 'Electronics',
    sku: 'ELE0001',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23',
    description: 'Premium Android smartphone',
    price: 74999,
    stock: 8,
    minStock: 10,
    category: 'Electronics',
    sku: 'ELE0002',
  },
  {
    id: '3',
    name: 'AirPods Pro',
    description: 'Wireless earbuds with noise cancellation',
    price: 24900,
    stock: 0,
    minStock: 5,
    category: 'Electronics',
    sku: 'ELE0003',
  },
  {
    id: '4',
    name: 'Cotton T-Shirt',
    description: 'Premium quality cotton t-shirt',
    price: 899,
    stock: 50,
    minStock: 20,
    category: 'Clothing',
    sku: 'CLO0001',
  },
];

const initialState = {
  products: demoProducts,
  currentProduct: null,
  categories: [
    'Electronics',
    'Clothing',
    'Food & Beverages',
    'Home & Garden',
    'Books',
  ],
  stats: {
    totalProducts: 4,
    lowStock: 1,
    outOfStock: 1,
    totalValue: 0,
  },
  isLoading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    fetchProducts: state => {
      state.isLoading = false;
      // Products are already in state
    },
    fetchInventoryStats: state => {
      state.isLoading = false;
      // Calculate stats from products
      const totalProducts = state.products.length;
      const lowStock = state.products.filter(
        p => p.stock <= p.minStock && p.stock > 0,
      ).length;
      const outOfStock = state.products.filter(p => p.stock === 0).length;
      const totalValue = state.products.reduce(
        (sum, p) => sum + p.price * p.stock,
        0,
      );

      state.stats = {
        totalProducts,
        lowStock,
        outOfStock,
        totalValue,
      };
    },
    addProduct: (state, action) => {
      const newProduct = {
        id: Date.now().toString(),
        ...action.payload,
      };
      state.products.push(newProduct);
      state.stats.totalProducts += 1;
      state.isLoading = false;
    },
    updateProductStock: (state, action) => {
      const { productId, stock } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (product) {
        product.stock = stock;
      }
    },
    deleteProduct: (state, action) => {
      const productId = action.payload;
      state.products = state.products.filter(p => p.id !== productId);
      state.stats.totalProducts -= 1;
    },
    clearError: state => {
      state.error = null;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  fetchProducts,
  fetchInventoryStats,
  addProduct,
  updateProductStock,
  deleteProduct,
  clearError,
  setLoading,
} = inventorySlice.actions;

export default inventorySlice.reducer;
