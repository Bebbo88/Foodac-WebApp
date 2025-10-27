import React from "react";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import Card from "@/components/cards/Card";

export default function WishList() {
  return (
    <>
      <BreedCrumbs />
      <div className="text-center md:mb-16 my-20">
        <h2 className="main-header text-3xl md:text-4xl lg:text-7xl ">
          Wishlist
        </h2>
      </div>
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2  md:gap-8  sm:gap-8 md:grid-cols-3 lg:grid-cols-4 gap-8  w-full px-4 my-10">
          {[...Array(7)].map((_, index) => (
            <div key={index}>
              <Card />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
