import React from "react";
import { Award, Users, Clock, Star } from "lucide-react";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";

export default function About() {
  return (
    <>
      <BreedCrumbs />
      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <div className="text-center mb-16">
          <p className="text-red-500 text-sm font-semibold tracking-wider mb-2">
            ABOUT US
          </p>
          <h1 className="text-5xl font-bold mb-4">OUR STORY</h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Welcome to Ahmed Tarek Restaurant - Where passion meets flavor
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="relative group">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 shadow-2xl">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
                  alt="Restaurant"
                  className="w-full h-auto rounded-lg shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">WHO WE ARE</h2>

            <p className="text-gray-400 leading-relaxed">
              Since 2020, we've been serving the finest burgers in town. Our
              commitment to quality ingredients, authentic flavors, and
              exceptional service has made us a beloved destination for food
              lovers.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Every burger is crafted with passion and precision. We source the
              freshest ingredients, hand-select our beef, and create unique
              flavor combinations that will tantalize your taste buds.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Our team of expert chefs brings years of culinary experience to
              every dish, ensuring that each bite is an unforgettable
              experience.
            </p>

            <button className="bg-red-600 hover:bg-red-700 cursor-pointer text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              View Menu
            </button>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800">
            <Award className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">50+</p>
            <p className="text-gray-400">Awards Won</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800">
            <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">10K+</p>
            <p className="text-gray-400">Happy Customers</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800">
            <Clock className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">5+</p>
            <p className="text-gray-400">Years Experience</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800">
            <Star className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-4xl font-bold mb-2">4.9</p>
            <p className="text-gray-400">Average Rating</p>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-12">
          <p className="text-red-500 text-sm font-semibold tracking-wider mb-2">
            OUR VALUES
          </p>
          <h2 className="text-4xl font-bold mb-16">WHAT DRIVES US</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-gray-800 cursor-pointer hover:border-red-600 transition-all duration-300">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4">Quality First</h3>
            <p className="text-gray-400">
              We never compromise on quality. Every ingredient is carefully
              selected to ensure the best taste and freshness in every bite.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-gray-800 cursor-pointer hover:border-red-600 transition-all duration-300">
            <div className="text-5xl mb-4">💝</div>
            <h3 className="text-2xl font-bold mb-4">Passion</h3>
            <p className="text-gray-400">
              Cooking is our passion. We pour our hearts into every dish,
              creating memorable experiences for our customers.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-gray-800 cursor-pointer hover:border-red-600 transition-all duration-300">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-4">Community</h3>
            <p className="text-gray-400">
              We're more than a restaurant - we're a community. Building lasting
              relationships with our customers is at the heart of everything we
              do.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <p className="text-red-500 text-sm font-semibold tracking-wider mb-2">
            MEET THE TEAM
          </p>
          <h2 className="text-4xl font-bold mb-4">OUR EXPERT CHEFS</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our talented team of chefs brings decades of combined experience to
            create culinary masterpieces
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Chef Ahmed",
              role: "Head Chef",
              image:
                "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&q=80",
            },
            {
              name: "Chef Sarah",
              role: "Sous Chef",
              image:
                "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80",
            },
            {
              name: "Chef Mohamed",
              role: "Grill Master",
              image:
                "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80",
            },
          ].map((chef, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-gray-800 hover:border-red-600 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-1">{chef.name}</h3>
                  <p className="text-red-500 font-semibold">{chef.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
