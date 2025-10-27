import React, { useState } from "react";
import { Link } from "react-router-dom";
import BreadCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import { FaLock, FaCreditCard, FaMapMarkerAlt } from "react-icons/fa";

export default function CheckOut() {
  const [checkoutData, setCheckoutData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "card",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order placed:", checkoutData);
    alert("Order placed successfully!");
  };

  const handleChange = (field, value) => {
    setCheckoutData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <>
      <BreadCrumbs />
      <section className="px-4 md:px-16 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Secure Checkout
            </h1>
            <p className="text-gray-400">
              Complete your order in just a few steps
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Information */}
              <div className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <FaMapMarkerAlt className="text-red-500 text-2xl" />
                  <h2 className="text-2xl font-bold">Shipping Information</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={checkoutData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={checkoutData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={checkoutData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      required
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={checkoutData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      required
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Street Address"
                    value={checkoutData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                    required
                  />

                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={checkoutData.zipCode}
                    onChange={(e) => handleChange("zipCode", e.target.value)}
                    className="w-full bg-black border-2 border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                    required
                  />

                  {/* Payment Method */}
                  <div className="pt-6 border-t border-gray-700">
                    <div className="flex items-center gap-3 mb-6">
                      <FaCreditCard className="text-red-500 text-2xl" />
                      <h2 className="text-2xl font-bold">Payment Method</h2>
                    </div>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer p-4 bg-black rounded-lg border-2 border-gray-700 hover:border-red-500 transition-colors">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={checkoutData.paymentMethod === "card"}
                          onChange={(e) =>
                            handleChange("paymentMethod", e.target.value)
                          }
                          className="w-5 h-5 text-red-500"
                        />
                        <span className="font-semibold">Credit/Debit Card</span>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer p-4 bg-black rounded-lg border-2 border-gray-700 hover:border-red-500 transition-colors">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cash"
                          checked={checkoutData.paymentMethod === "cash"}
                          onChange={(e) =>
                            handleChange("paymentMethod", e.target.value)
                          }
                          className="w-5 h-5 text-red-500"
                        />
                        <span className="font-semibold">Cash on Delivery</span>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer p-4 bg-black rounded-lg border-2 border-gray-700 hover:border-red-500 transition-colors">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="wallet"
                          checked={checkoutData.paymentMethod === "wallet"}
                          onChange={(e) =>
                            handleChange("paymentMethod", e.target.value)
                          }
                          className="w-5 h-5 text-red-500"
                        />
                        <span className="font-semibold">Digital Wallet</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white py-4 rounded-full text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-500/30 flex items-center justify-center gap-2"
                  >
                    <FaLock />
                    Place Order Securely
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="font-bold">180 EG</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Shipping</span>
                    <span className="font-bold text-green-500">Free</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Tax</span>
                    <span className="font-bold">20 EG</span>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6 mb-6">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-red-500">200 EG</span>
                  </div>
                </div>

                <div className="text-xs text-gray-500 space-y-2">
                  <p>✓ Secure Checkout</p>
                  <p>✓ Free shipping on all orders</p>
                  <p>✓ 30-day return policy</p>
                </div>

                <Link
                  to="/cart"
                  className="block text-center mt-6 text-red-500 hover:text-red-600 transition-colors"
                >
                  ← Back to Cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
