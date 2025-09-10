import React from "react";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <div className="h-[500px] my-20 mx-auto w-full hidden lg:block">
      <div className="relative flex flex-col items-start justify-center">
        <img src={assets.offer_banner_1} alt="" className="w-full" />
        <div className="absolute top-1/4 left-10 flex flex-col gap-3">
          <p>THIS WEEK'S TOP PICK</p>
          <h1 className="text-5xl font-bold w-3/4">
            Drop Cut Gold Necklace With Earrings Set
          </h1>
          <span className="text-lg pb-2">
            Awesome product with great quality
          </span>
          <button className="cursor-pointer w-1/4 ">SHOP NOW</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
