import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    id: '1',
    name: 'Demo User',
    email: 'demo@orderhub.com',
    businessName: 'Demo Business',
    phone: '+91 9876543210',
  },
  token: 'demo-token',
  isAuthenticated: true, // Always true - no authentication needed
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Keep logout functionality for the profile screen
    logout: state => {
      // Don't actually logout - just show a message
      console.log('Logout clicked - but staying logged in for demo');
    },
    clearError: state => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { logout, clearError, setUser, updateProfile, setLoading } =
  authSlice.actions;
export default authSlice.reducer;
