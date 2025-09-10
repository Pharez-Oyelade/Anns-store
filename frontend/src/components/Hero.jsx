import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between py-20 px-6 md:px-12">
        {/* Left: Text Content */}
        <div className="flex-1 text-left md:pr-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Elevate Your Look
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-700 mb-6 font-medium">
            Discover Your Perfect Style
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
            Explore our curated collection of fashion essentials that blend
            comfort and style. From everyday wear to special occasions, find
            pieces that resonate with your unique taste.
          </p>
          <button className="px-8 py-3 bg-[#381460] text-white rounded-full font-semibold shadow hover:bg-[#ff4500] transition-all duration-200">
            Shop Now
          </button>
        </div>
        {/* Right: Hero Image */}
        <div className="flex-1 flex justify-center items-center mt-12 md:mt-0">
          <img
            src={assets.shop_image}
            alt="Shop Hero"
            className="w-full max-w-md rounded-2xl shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
