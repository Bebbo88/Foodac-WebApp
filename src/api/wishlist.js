import api from "../axios/axiosConfig";

// Get wishlist items
export const getWishlistItems = async (userId) => {
  try {
    const response = await api.get(`/wishlist?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    throw error;
  }
};

// Add item to wishlist
export const addToWishlist = async (item) => {
  try {
    const response = await api.post("/wishlist", item);
    return response.data;
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    throw error;
  }
};

// Remove item from wishlist
export const removeFromWishlist = async (id) => {
  try {
    const response = await api.delete(`/wishlist/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    throw error;
  }
};

// Check if item is in wishlist
export const isInWishlist = async (userId, productId) => {
  try {
    const response = await api.get(
      `/wishlist?userId=${userId}&productId=${productId}`
    );
    return response.data.length > 0;
  } catch (error) {
    console.error("Error checking wishlist:", error);
    throw error;
  }
};
