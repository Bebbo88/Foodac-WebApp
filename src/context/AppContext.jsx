import React, { createContext, useContext, useState, useEffect } from "react";
import {
  addToCart as apiAddToCart,
  getCartItems,
  updateCartItem,
  removeFromCart,
} from "../api/cart";
import {
  addToWishlist as apiAddToWishlist,
  getWishlistItems,
  removeFromWishlist,
} from "../api/wishlist";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Load cart on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const items = await getCartItems("user1");
        setCart(items);
        setCartCount(items.length);
      } catch (error) {
        console.error("Error loading cart:", error);
      }
    };
    loadCart();
  }, []);

  // Load wishlist on mount
  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const items = await getWishlistItems("user1");
        setWishlist(items);
        setWishlistCount(items.length);
      } catch (error) {
        console.error("Error loading wishlist:", error);
      }
    };
    loadWishlist();
  }, []);

  // Add to cart
  const addToCart = async (product, quantity = 1) => {
    try {
      const cartItem = {
        productId: product.id,
        userId: "user1",
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
        category: product.category,
      };
      const newItem = await apiAddToCart(cartItem);
      setCart([...cart, newItem]);
      setCartCount(cart.length + 1);
      return { success: true, message: "Added to cart!" };
    } catch (error) {
      console.error("Error adding to cart:", error);
      return { success: false, message: "Failed to add to cart" };
    }
  };

  // Remove from cart
  const removeCartItem = async (id) => {
    try {
      await removeFromCart(id);
      const updatedCart = cart.filter((item) => item.id !== id);
      setCart(updatedCart);
      setCartCount(updatedCart.length);
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  // Update cart quantity
  const updateCartQuantity = async (id, quantity) => {
    try {
      await updateCartItem(id, { quantity });
      const updatedCart = cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
      setCart(updatedCart);
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  };

  // Add to wishlist
  const addToWishlist = async (product) => {
    try {
      const wishlistItem = {
        productId: product.id,
        userId: "user1",
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      };
      const newItem = await apiAddToWishlist(wishlistItem);
      setWishlist([...wishlist, newItem]);
      setWishlistCount(wishlist.length + 1);
      return { success: true, message: "Added to wishlist!" };
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      return { success: false, message: "Failed to add to wishlist" };
    }
  };

  // Remove from wishlist
  const removeWishlistItem = async (id) => {
    try {
      await removeFromWishlist(id);
      const updatedWishlist = wishlist.filter((item) => item.id !== id);
      setWishlist(updatedWishlist);
      setWishlistCount(updatedWishlist.length);
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  const value = {
    cart,
    wishlist,
    cartCount,
    wishlistCount,
    addToCart,
    removeCartItem,
    updateCartQuantity,
    addToWishlist,
    removeWishlistItem,
    reloadCart: async () => {
      const items = await getCartItems("user1");
      setCart(items);
      setCartCount(items.length);
    },
    reloadWishlist: async () => {
      const items = await getWishlistItems("user1");
      setWishlist(items);
      setWishlistCount(items.length);
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
