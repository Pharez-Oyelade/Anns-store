import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { shopContext } from "../context/ShopContext";
import LatestCarousel from "./LatestCarousel";

const LatestProducts = () => {
  return (
    <div>
      <h1 className="text-center text-4xl font-bold">Latest Products</h1>
      <div className="flex gap-5 my-10 px-[10%] overflow-scroll w-[100%]">
        <LatestCarousel />
      </div>
    </div>
  );
};

export default LatestProducts;
