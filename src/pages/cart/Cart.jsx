import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useApp } from "../../context/AppContext";

export default function Cart() {
  const { cart, reloadCart, updateCartQuantity, removeCartItem } = useApp();
  const [total, setTotal] = useState(0);

  useEffect(() => {
    reloadCart();
  }, []);

  useEffect(() => {
    const calculatedTotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(calculatedTotal);
  }, [cart]);

  const handleQuantityChange = async (item, change) => {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0) {
      await updateCartQuantity(item.id, newQuantity);
    }
  };

  const handleRemove = async (item) => {
    await removeCartItem(item.id);
  };

  if (cart.length === 0) {
    return (
      <>
        <BreedCrumbs />
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-6xl mb-6">🛒</div>
          <h3 className="text-3xl font-bold mb-4">Your cart is empty</h3>
          <p className="text-gray-400 mb-8">
            Start adding delicious items to your cart!
          </p>
          <Link
            to="/shop"
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            Browse Products
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <BreedCrumbs />
      <section className="px-4 md:px-16 py-12 md:py-20 ">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">
            {cart.length} {cart.length === 1 ? "Item" : "Items"} In Cart
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-4 md:p-6 flex items-center gap-4 md:gap-6 hover:border-red-500/50 transition-colors"
                >
                  <Link to={`/productdetails/${item.productId}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                  </Link>

                  <div className="flex-1">
                    <h3 className="text-sm md:text-base font-bold uppercase tracking-wider mb-2">
                      {item.name}
                    </h3>
                    <div className="text-red-500 text-lg md:text-xl font-bold mb-2">
                      {item.price} EG each
                    </div>
                    <div className="text-xs md:text-sm text-gray-400">
                      {item.category}
                    </div>
                    <div className="text-lg font-bold text-white mt-2">
                      Total: {(item.price * item.quantity).toFixed(2)} EG
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-black rounded-full px-2 py-2">
                      <button
                        onClick={() => handleQuantityChange(item, 1)}
                        className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-red-500 rounded-full transition-colors"
                      >
                        <FaPlus size={16} />
                      </button>
                      <span className="text-lg font-bold min-w-[30px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item, -1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-red-500 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <FaMinus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemove(item)}
                      className="p-2 hover:bg-red-600 rounded-full transition-colors cursor-pointer"
                    >
                      <FaTrash
                        className="text-red-500 hover:text-white"
                        size={18}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-6 md:p-8 sticky top-24">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-base md:text-lg">
                    <span className="text-gray-400">SUBTOTAL</span>
                    <span className="font-bold">{total.toFixed(2)} EG</span>
                  </div>
                  <div className="flex justify-between items-center text-base md:text-lg">
                    <span className="text-gray-400">SHIPPING</span>
                    <span className="font-bold text-green-500">Free</span>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6 mb-6">
                  <div className="flex justify-between items-center text-xl md:text-2xl font-bold">
                    <span>TOTAL</span>
                    <span className="text-red-500">{total.toFixed(2)} EG</span>
                  </div>
                </div>

                <Link to="/checkout" className="block">
                  <button className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white py-4 md:py-5 rounded-full text-base md:text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-500/30">
                    Checkout
                  </button>
                </Link>

                <div className="mt-6 text-center text-xs md:text-sm text-gray-500">
                  <p>Secure Checkout</p>
                  <p className="mt-1">Free shipping on all orders</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
