import CardsSwiper from "@/components/cardSwiper/CardSwiper";
import React from "react";

export default function Home() {
  return (
    <>
      <section className="text-center">
        <main className="home-img text-white relative" />
        <div className=" absolute top-80">
          {" "}
          <h1 className="text-8xl main-header">
            Crafting your Exceptional Dining Reservations
          </h1>
          <h3 className="w-lg center m-auto">
            Reservation is a steh3 into a world of gastronomic wonder. Reserve
            your table today and let us paint your culinary dreams into reality.
          </h3>
        </div>
      </section>
      <CardsSwiper title={"Most Recent"} category={null} swiperId="recent" />
      <CardsSwiper title={"Top Rated"} category={"popular"} swiperId="rated" />
      <CardsSwiper
        title={"Vegetarian Specials"}
        category={"Vegetarian"}
        swiperId="vegetarian"
      />
      <CardsSwiper
        title={"Chicken Favorites"}
        category={"Chicken"}
        swiperId="chicken"
      />
    </>
  );
}
