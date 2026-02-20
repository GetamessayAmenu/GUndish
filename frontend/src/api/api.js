import axios from 'axios';

// Base API URL from environment variable
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      // Only redirect if not already on login/register page
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      const currentPath = window.location.pathname;
      if (!currentPath.includes('/login') && !currentPath.includes('/register')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  
  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },
};

// Users API
export const usersAPI = {
  // Get current user profile (validates JWT)
  getMe: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },
  
  // Update user profile
  updateProfile: async (data) => {
    const response = await api.patch('/users/me', data);
    return response.data;
  },
};

// Listings API
export const listingsAPI = {
  // Get all approved listings with filters
  // Backend returns { items, total }, we normalize to { listings, total }
  getAll: async (params = {}) => {
    // If mocks are enabled via VITE_USE_MOCKS, return local mock data
    if (import.meta.env.VITE_USE_MOCKS === 'true') {
      // Lazy import to keep production bundle small
      const { getMockListings } = await import('../mocks/mockListings');
      return getMockListings(params);
    }

    const response = await api.get('/listings', { params });
    // Normalize backend response structure
    return {
      listings: response.data.items || [],
      total: response.data.total || 0,
    };
  },
  
  // Get single listing by ID
  getOne: async (id) => {
    if (import.meta.env.VITE_USE_MOCKS === 'true') {
      const { getMockListingById } = await import('../mocks/mockListings');
      return getMockListingById(id);
    }

    const response = await api.get(`/listings/${id}`);
    return response.data;
  },
  
  // Get listings by seller ID
  getBySeller: async (sellerId) => {
    const response = await api.get(`/listings/seller/${sellerId}`);
    return response.data;
  },
  
  // Create new listing (requires seller/admin role)
  create: async (data) => {
    // Handle FormData (for file uploads) vs JSON data
    if (data instanceof FormData) {
      // For FormData, send as multipart/form-data
      const response = await api.post('/listings', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } else {
      // For regular JSON data
      const response = await api.post('/listings', data);
      return response.data;
    }
  },
  
  // Update listing (requires ownership or admin)
  update: async (id, data) => {
    const response = await api.patch(`/listings/${id}`, data);
    return response.data;
  },
};

// Orders API
export const ordersAPI = {
  create: async (data) => {
    if (import.meta.env.VITE_USE_MOCKS === 'true') {
      const { createMockOrder } = await import('../mocks/mockOrders');
      return createMockOrder(data);
    }

    const response = await api.post('/orders', data);
    return response.data;
  },
};

// Admin API
export const adminAPI = {
  // Get pending listings
  getPendingListings: async (limit = 50, offset = 0) => {
    const response = await api.get('/admin/listings/pending', {
      params: { limit, offset },
    });
    // Normalize backend response structure
    return {
      listings: response.data.items || [],
      total: response.data.total || 0,
    };
  },
  
  // Approve or reject listing
  // Backend expects lowercase: 'pending', 'approved', 'rejected'
  setListingStatus: async (id, status) => {
    // Convert uppercase to lowercase to match backend enum
    const normalizedStatus = status.toLowerCase();
    const response = await api.patch(`/admin/listings/${id}/status`, { status: normalizedStatus });
    return response.data;
  },
  
  // Ban/unban user
  banUser: async (userId, isBanned) => {
    const response = await api.patch(`/admin/users/${userId}/ban`, { isBanned });
    return response.data;
  },
};

export default api;
