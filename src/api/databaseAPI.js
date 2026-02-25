// API configuration and utility functions for database operations

const API_BASE_URL = 'http://localhost:5000/api';

// ==================== LOGIN HISTORY FUNCTIONS ====================

export const loginHistory = {
  // Record user login
  recordLogin: async (userId, ipAddress, userAgent, deviceType) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login-history/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          ip_address: ipAddress,
          user_agent: userAgent,
          device_type: deviceType
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error recording login:', error);
      throw error;
    }
  },

  // Record user logout
  recordLogout: async (loginId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login-history/logout/${loginId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      return await response.json();
    } catch (error) {
      console.error('Error recording logout:', error);
      throw error;
    }
  },

  // Get login history for a user
  getHistory: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login-history/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching login history:', error);
      throw error;
    }
  }
};

// ==================== SAVED ITEMS FUNCTIONS ====================

export const savedItems = {
  // Add item to saved list
  add: async (userId, itemId, itemName, itemType, itemDescription, itemImage) => {
    try {
      const response = await fetch(`${API_BASE_URL}/saved-items/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          item_id: itemId,
          item_name: itemName,
          item_type: itemType,
          item_description: itemDescription,
          item_image: itemImage
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error saving item:', error);
      throw error;
    }
  },

  // Remove item from saved list
  remove: async (savedItemId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/saved-items/${savedItemId}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error removing saved item:', error);
      throw error;
    }
  },

  // Get all saved items for user
  getAll: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/saved-items/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching saved items:', error);
      throw error;
    }
  },

  // Check if item is saved
  check: async (userId, itemId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/saved-items/check/${userId}/${itemId}`);
      return await response.json();
    } catch (error) {
      console.error('Error checking saved item:', error);
      throw error;
    }
  }
};

// ==================== WISHLIST FUNCTIONS ====================

export const wishlist = {
  // Add item to wishlist
  add: async (userId, itemId, itemName, itemType, itemDescription, itemImage, priority = 'medium') => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          item_id: itemId,
          item_name: itemName,
          item_type: itemType,
          item_description: itemDescription,
          item_image: itemImage,
          priority: priority
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  },

  // Remove item from wishlist
  remove: async (wishlistId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/${wishlistId}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  },

  // Get all wishlist items for user
  getAll: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching wishlist:', error);
      throw error;
    }
  },

  // Update wishlist item priority
  updatePriority: async (wishlistId, priority) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/${wishlistId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priority })
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating wishlist priority:', error);
      throw error;
    }
  },

  // Check if item is in wishlist
  check: async (userId, itemId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/check/${userId}/${itemId}`);
      return await response.json();
    } catch (error) {
      console.error('Error checking wishlist:', error);
      throw error;
    }
  }
};

// ==================== USER FUNCTIONS ====================

export const users = {
  // Get user details
  getDetails: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching user details:', error);
      throw error;
    }
  }
};

export default {
  loginHistory,
  savedItems,
  wishlist,
  users
};
