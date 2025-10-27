import api from "../axios/axiosConfig";

// Get cart items
export const getCartItems = async (userId) => {
  try {
    const response = await api.get(`/cart?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart:", error);
    throw error;
  }
};

// Add item to cart
export const addToCart = async (item) => {
  try {
    const response = await api.post("/cart", item);
    return response.data;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};

// Update cart item
export const updateCartItem = async (id, item) => {
  try {
    const response = await api.patch(`/cart/${id}`, item);
    return response.data;
  } catch (error) {
    console.error("Error updating cart item:", error);
    throw error;
  }
};

// Remove item from cart
export const removeFromCart = async (id) => {
  try {
    const response = await api.delete(`/cart/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};

// Clear cart
export const clearCart = async (userId) => {
  try {
    const response = await api.delete(`/cart?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error clearing cart:", error);
    throw error;
  }
};
