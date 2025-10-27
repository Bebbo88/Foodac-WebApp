import React from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function Card() {
  return (
    <>
      <div
        className="w-96 rounded-2xl overflow-hidden bg-black p-3 
                   transition-all duration-500 ease-in-out 
                   hover:-translate-y-2 hover:shadow-[0_8px_25px_rgba(255,255,255,0.15)]"
      >
        <img
          src="./assets/images/41e8bda7a34a0afed94adb44b40d68910d5ddcf0.jpg"
          alt=""
          className="w-full h-64 object-cover rounded-xl transition-all duration-500 ease-in-out hover:scale-105"
        />

        <div className="flex justify-between mt-3">
          <h5 className="text-white text-lg font-semibold">150 EG</h5>
          <div className="flex gap-1.5 items-center justify-center">
            <h5 className="text-white">3</h5>
            <FaStar color="yellow" />
          </div>
        </div>

        <hr className="mx-3 opacity-30 my-3" />

        <h2 className="mb-3 text-white text-lg font-semibold">
          Pork Chop with Apple Chutney
        </h2>
        <div className="flex gap-2 mb-1 text-gray-300">
          <img src="./assets/images/Frame 7.svg" alt="" />
          <p>4 Pieces</p>
        </div>
        <div className="flex gap-2 text-gray-300">
          <img src="./assets/images/Frame 7.svg" alt="" />
          <p>Spicy Sauce</p>
        </div>

        <button
          className="mt-6 w-full border border-red-600 text-white rounded-full py-3 
                     cursor-pointer transition-all duration-500 ease-in-out
                     hover:bg-red-600 hover:scale-105"
        >
          Add To Cart
        </button>
      </div>
    </>
  );
}
