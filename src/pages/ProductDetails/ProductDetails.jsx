import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import BreadCrumbs from "@/components/breadCrumbs/BreadCrumbs";
import { getProductById } from "../../api/products";

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
      setLoading(false);
    };
    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
          <p className="text-gray-400 mt-4">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <BreadCrumbs />
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <div className="text-center mb-8">
          <p className="text-red-500 text-sm font-semibold tracking-wider mb-2">
            {product.category.toUpperCase()}S
          </p>
          <h1 className="text-5xl font-bold">{product.name}</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="bg-linear-to-br from-gray-900 to-black rounded-2xl p-8 shadow-2xl">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">{product.name}</h2>

            <p className="text-gray-400 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-bold text-red-500">
                {product.price} EG
              </span>
              {product.oldPrice && (
                <span className="text-gray-500 line-through text-2xl">
                  {product.oldPrice} EG
                </span>
              )}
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
                <p className="font-semibold">{product.spicyLevel}</p>
              </div>
              <div className="text-center p-4 bg-gray-900 rounded-lg">
                <p className="text-3xl mb-2">⚡</p>
                <p className="text-sm text-gray-400">Prep Time</p>
                <p className="font-semibold">{product.prepTime}</p>
              </div>
              <div className="text-center p-4 bg-gray-900 rounded-lg">
                <p className="text-3xl mb-2">⭐</p>
                <p className="text-sm text-gray-400">Rating</p>
                <p className="font-semibold">{product.rating}/5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
