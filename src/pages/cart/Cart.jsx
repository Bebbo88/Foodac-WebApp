import React, { useState } from "react";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "PORK CHOP WITH APPLE CHUTNEY",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
      quantity: 1,
      pieces: "4 Pieces",
      sauce: "Spicy Sauce",
    },
    {
      id: 2,
      name: "PORK CHOP WITH APPLE CHUTNEY",
      price: 150,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
      quantity: 1,
      pieces: "4 Pieces",
      sauce: "Spicy Sauce",
    },
    {
      id: 3,
      name: "PORK CHOP WITH APPLE CHUTNEY",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400",
      quantity: 1,
      pieces: "4 Pieces",
      sauce: "Spicy Sauce",
    },
  ]);

  return (
    <>
      <BreedCrumbs />
      <section className="px-4 md:px-16 py-12 md:py-20 ">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">
            {cartItems.length} Items In Cart
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-4 md:p-6 flex items-center gap-4 md:gap-6 hover:border-red-500/50 transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm md:text-base font-bold uppercase tracking-wider mb-2">
                      {item.name}
                    </h3>
                    <div className="text-red-500 text-lg md:text-xl font-bold mb-2">
                      {item.price} EG
                    </div>
                    <div className="text-xs md:text-sm text-gray-400">
                      {item.pieces} • {item.sauce}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-black rounded-full px-2 py-2">
                      <button className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-red-500 rounded-full transition-colors">
                        <FaPlus size={16} />
                      </button>
                      <span className="text-lg font-bold min-w-[30px] text-center">
                        {item.quantity}
                      </span>
                      <button className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-red-500 rounded-full transition-colors">
                        <FaMinus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-900 border-2 border-gray-700 rounded-2xl p-6 md:p-8 sticky top-24">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-base md:text-lg">
                    <span className="text-gray-400">TOTAL</span>
                    <span className="font-bold">23000 EG</span>
                  </div>
                  <div className="flex justify-between items-center text-base md:text-lg">
                    <span className="text-gray-400">SHIPPING</span>
                    <span className="font-bold text-green-500">Free</span>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6 mb-6">
                  <div className="flex justify-between items-center text-xl md:text-2xl font-bold">
                    <span>TOTAL</span>
                    <span className="text-red-500">23000 EG</span>
                  </div>
                </div>

                <button className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white py-4 md:py-5 rounded-full text-base md:text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-500/30">
                  Checkout
                </button>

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
