import React, { useState } from "react";
import BreadCrumbs from "@/components/breadCrumbs/BreadCrumbs";

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  // const [isLiked, setIsLiked] = useState(false);

  return (
    <>
      <BreadCrumbs />
      {/* Product Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <div className="text-center mb-8">
          <p className="text-red-500 text-sm font-semibold tracking-wider mb-2">
            BURGERS
          </p>
          <h1 className="text-5xl font-bold">BURGER SPICY LARGE</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="relative group">
            {/* <button
              onClick={() => setIsLiked(!isLiked)}
              className="absolute top-4 right-4 z-20 bg-red-600 hover:bg-red-700 w-12 h-12 rounded-full flex items-center justify-center transition-transform hover:scale-110"
            >
              <Heart className={`w-6 h-6 ${isLiked ? "fill-white" : ""}`} />
            </button> */}

            <div className="bg-linear-to-br from-gray-900 to-black rounded-2xl p-8 shadow-2xl">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
                  alt="Burger Spicy Large"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">BURGER SPICY LARGE</h2>

            <p className="text-gray-400 leading-relaxed">
              LOREM IPSUM DOLOR SIT AMET CONSECTETUR. ENIM ULLAMCORPER
              PELLENTESQUE CONSECTETUR EGESTAS DIAM VOLUTPAT LAOREET AMET. PROIN
              ELIT EU ADIPISCING SUSPENDISSE.
            </p>

            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-bold text-red-500">160 EG</span>
              <span className="text-gray-500 line-through text-2xl">
                200 EG
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-700 rounded-lg ">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 bg-gray-800 cursor-pointer hover:bg-gray-700 transition"
                >
                  -
                </button>
                <span className="px-6 py-3 bg-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 bg-gray-800 cursor-pointer hover:bg-gray-700 transition"
                >
                  +
                </button>
              </div>

              <button className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white py-4 md:py-5 rounded-full text-base md:text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-500/30">
                Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-gray-900 rounded-lg">
                <p className="text-3xl mb-2">🔥</p>
                <p className="text-sm text-gray-400">Spicy Level</p>
                <p className="font-semibold">High</p>
              </div>
              <div className="text-center p-4 bg-gray-900 rounded-lg">
                <p className="text-3xl mb-2">⚡</p>
                <p className="text-sm text-gray-400">Prep Time</p>
                <p className="font-semibold">15 min</p>
              </div>
              <div className="text-center p-4 bg-gray-900 rounded-lg">
                <p className="text-3xl mb-2">⭐</p>
                <p className="text-sm text-gray-400">Rating</p>
                <p className="font-semibold">4.8/5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
