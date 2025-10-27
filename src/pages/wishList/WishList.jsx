import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import Card from "@/components/cards/Card";
import { useApp } from "../../context/AppContext";
import { FaTrash } from "react-icons/fa";

export default function WishList() {
  const { wishlist, reloadWishlist, removeWishlistItem } = useApp();

  useEffect(() => {
    reloadWishlist();
  }, []);

  const handleRemove = async (item) => {
    await removeWishlistItem(item.id);
  };

  return (
    <>
      <BreedCrumbs />
      <div className="text-center md:mb-16 my-20">
        <h2 className="main-header text-3xl md:text-4xl lg:text-5xl">
          My Wishlist
        </h2>
        <p className="text-gray-400 mt-4">{wishlist.length} items saved</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-6xl mb-6">💔</div>
          <h3 className="text-2xl font-bold mb-4">Your wishlist is empty</h3>
          <p className="text-gray-400 mb-8">
            Start adding your favorite items!
          </p>
          <Link
            to="/shop"
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full px-4 my-10">
            {wishlist.map((item) => (
              <div key={item.id} className="relative group">
                <Link to={`/productdetails/${item.productId}`}>
                  <Card product={item} showActions={false} />
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleRemove(item);
                  }}
                  className="absolute top-4 left-4 z-20 bg-black/70 hover:bg-red-600 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                >
                  <FaTrash className="text-white" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
