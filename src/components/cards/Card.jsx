import React, { useState } from "react";
import { FaStar, FaHeart } from "react-icons/fa6";
import { useApp } from "../../context/AppContext";

export default function Card({ product, showActions = true }) {
  const { addToCart, addToWishlist } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState("");

  if (!product) return null;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    const result = await addToCart(product);
    setMessage(result.message);
    setIsAdding(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleAddToWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const result = await addToWishlist(product);
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);
  };

  if (!product) return null;

  return (
    <>
      <div
        className="w-96 rounded-2xl overflow-hidden bg-black p-3 
                   transition-all duration-500 ease-in-out 
                   hover:-translate-y-2 hover:shadow-[0_8px_25px_rgba(255,255,255,0.15)] relative"
      >
        {showActions && (
          <button
            onClick={handleAddToWishlist}
            className="absolute top-2 right-2 z-10 bg-red-600 hover:bg-red-700 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
          >
            <FaHeart className="text-white" size={16} />
          </button>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-xl transition-all duration-500 ease-in-out hover:scale-105"
        />

        {message && (
          <div className="absolute bottom-20 left-0 right-0 bg-red-600 text-white px-4 py-2 rounded-lg mx-3 text-sm font-semibold animate-bounce">
            {message}
          </div>
        )}

        <div className="flex justify-between mt-3">
          <h5 className="text-white text-lg font-semibold">
            {product.price} EG
          </h5>
          <div className="flex gap-1.5 items-center justify-center">
            <h5 className="text-white">{product.rating}</h5>
            <FaStar color="yellow" />
          </div>
        </div>

        <hr className="mx-3 opacity-30 my-3" />

        <h2 className="mb-3 text-white text-lg font-semibold">
          {product.name}
        </h2>
        <div className="flex gap-2 mb-1 text-gray-300">
          <img src="./assets/images/Frame 7.svg" alt="" />
          <p>{product.pieces}</p>
        </div>
        <div className="flex gap-2 text-gray-300">
          <img src="./assets/images/Frame 7.svg" alt="" />
          <p>{product.spicyLevel} Spice</p>
        </div>

        {showActions && (
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="mt-6 w-full border border-red-600 text-white rounded-full py-3 
                     cursor-pointer transition-all duration-500 ease-in-out
                     hover:bg-red-600 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAdding ? "Adding..." : "Add To Cart"}
          </button>
        )}
      </div>
    </>
  );
}
