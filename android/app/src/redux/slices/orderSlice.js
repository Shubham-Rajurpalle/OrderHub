import { createSlice } from '@reduxjs/toolkit';
import { ORDER_STATUS } from '../../utils/constants';

const demoOrders = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    customerName: 'John Doe',
    channel: 'whatsapp',
    status: ORDER_STATUS.PENDING,
    totalAmount: 1250,
    items: [{ id: '1', name: 'Smartphone', quantity: 1, price: 1250 }],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    customerName: 'Jane Smith',
    channel: 'phone',
    status: ORDER_STATUS.VERIFIED,
    totalAmount: 750,
    items: [{ id: '2', name: 'Headphones', quantity: 2, price: 375 }],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    orderNumber: 'ORD-003',
    customerName: 'Mike Johnson',
    channel: 'website',
    status: ORDER_STATUS.DELIVERED,
    totalAmount: 2100,
    items: [{ id: '3', name: 'Laptop', quantity: 1, price: 2100 }],
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

const initialState = {
  orders: demoOrders,
  currentOrder: null,
  stats: {
    total: 3,
    pending: 1,
    verified: 1,
    shipped: 0,
    delivered: 1,
    cancelled: 0,
    revenue: 4100,
  },
  isLoading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    fetchDashboardStats: state => {
      // Simulate loading
      state.isLoading = false;
      // Stats are already calculated in initial state
    },
    fetchOrders: (state, action) => {
      state.isLoading = false;
      // Orders are already in state
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.orders.find(o => o.id === orderId);
      if (order) {
        const oldStatus = order.status;
        order.status = status;

        // Update stats
        if (state.stats[oldStatus] > 0) {
          state.stats[oldStatus] -= 1;
        }
        state.stats[status] = (state.stats[status] || 0) + 1;
      }
    },
    clearError: state => {
      state.error = null;
    },
  },
});

export const {
  fetchDashboardStats,
  fetchOrders,
  updateOrderStatus,
  clearError,
} = orderSlice.actions;
export default orderSlice.reducer;
