import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Scrollbar } from "swiper/modules";
import { FaArrowAltCircleRight, FaArrowAltCircleLeft } from "react-icons/fa";

import Card from "../cards/Card";
import { Link } from "react-router-dom";

export default function CardsSwiper({ title }) {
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
            nextEl: ".arrow-right",
            prevEl: ".arrow-left",
          }}
          scrollbar={{ el: ".swiper-progress" }}
          modules={[Navigation, Scrollbar]}
          className="mySwiper"
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3.5 },
          }}
        >
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
          <SwiperSlide>
            <Link to={"productdetails"}>
              <Card />
            </Link>{" "}
          </SwiperSlide>
        </Swiper>

        <div className="flex items-center justify-between mt-6">
          <div className="swiper-progress w-250 h-0.5 bg-gray-600 rounded-full"></div>

          <div className="flex items-center gap-5 ml-6">
            <div className="arrow-left text-3xl cursor-pointer hover:text-red-600 transition-colors duration-300">
              <FaArrowAltCircleLeft />
            </div>
            <div className="arrow-right text-3xl cursor-pointer hover:text-red-600 transition-colors duration-300">
              <FaArrowAltCircleRight />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
