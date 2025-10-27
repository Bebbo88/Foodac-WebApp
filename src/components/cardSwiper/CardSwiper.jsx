import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Scrollbar } from "swiper/modules";
import { FaArrowAltCircleRight, FaArrowAltCircleLeft } from "react-icons/fa";

import Card from "../cards/Card";
import { Link } from "react-router-dom";
import {
  getAllProducts,
  getPopularProducts,
  getProductsByCategory,
} from "../../api/products";

export default function CardsSwiper({ title, category, swiperId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let data;
        if (category === "popular") {
          data = await getPopularProducts();
        } else if (category) {
          data = await getProductsByCategory(category);
        } else {
          data = await getAllProducts();
        }
        // Shuffle and take 8 products for variety
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        setProducts(shuffled.slice(0, 8));
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, [title, category]);

  return (
    <>
      <div className="w-full px-10 mt-30 mb-50">
        <div className="flex gap-8 items-center mb-5">
          <div className="w-10 h-20 rounded-sm bg-red-800" />
          <h1 className="main-header text-5xl mt-10 mb-8 ">{title}</h1>
        </div>

        <Swiper
          slidesPerView={3.5}
          spaceBetween={30}
          navigation={{
            nextEl: `.arrow-right-${swiperId}`,
            prevEl: `.arrow-left-${swiperId}`,
          }}
          scrollbar={{ el: `.swiper-progress-${swiperId}` }}
          modules={[Navigation, Scrollbar]}
          className="mySwiper"
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3.5 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <Link to={`/productdetails/${product.id}`}>
                <Card product={product} />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex items-center justify-between mt-6">
          <div
            className={`swiper-progress-${swiperId} w-250 h-0.5 bg-gray-600 rounded-full`}
          ></div>

          <div className="flex items-center gap-5 ml-6">
            <div
              className={`arrow-left-${swiperId} text-3xl cursor-pointer hover:text-red-600 transition-colors duration-300`}
            >
              <FaArrowAltCircleLeft />
            </div>
            <div
              className={`arrow-right-${swiperId} text-3xl cursor-pointer hover:text-red-600 transition-colors duration-300`}
            >
              <FaArrowAltCircleRight />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
