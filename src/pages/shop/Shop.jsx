import React, { useState, useEffect } from "react";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import Card from "@/components/cards/Card";
import { Link } from "react-router-dom";
import { getAllProducts, getProductsByCategory } from "../../api/products";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("Vegetarian");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setLoading(true);
      try {
        const data = await getProductsByCategory(selectedCategory);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
      setLoading(false);
    };
    fetchCategoryProducts();
  }, [selectedCategory]);
  const categories = [
    {
      id: 1,
      name: "Vegetarian",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    },
    {
      id: 2,
      name: "Meal",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
    },
    {
      id: 3,
      name: "Chicken",
      image:
        "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400",
    },
    {
      id: 4,
      name: "Double",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    },
  ];
  return (
    <>
      <BreedCrumbs />
      <div className="text-center md:mb-16 my-20">
        <h2 className="main-header text-3xl md:text-4xl lg:text-5xl ">
          SHOP BY CATEGORY
        </h2>
      </div>
      <div className="flex justify-center gap-4 md:gap-20 mb-12 md:mb-16 flex-wrap max-w-4xl mx-auto">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => setSelectedCategory(category.name)}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div
              className={`relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 transition-all duration-300 ${
                selectedCategory === category.name
                  ? "border-red-500"
                  : "border-white"
              } hover:scale-105`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className={`mt-3 md:mt-4 text-sm md:text-base font-bold uppercase tracking-wider transition-colors ${
                selectedCategory === category.name
                  ? "text-red-500"
                  : "text-white"
              }`}
            >
              {category.name}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
            <p className="text-gray-400 mt-4">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2  md:gap-8  sm:gap-8 md:grid-cols-3 lg:grid-cols-4 gap-8  w-full px-4 my-10">
            {products.map((product) => (
              <div key={product.id}>
                <Link to={`/productdetails/${product.id}`}>
                  <Card product={product} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
