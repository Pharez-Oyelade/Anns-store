import React from "react";
import { assets } from "../assets/assets";

const FeaturedGrid = () => {
  return (
    <div className="my-20">
      <div className="grid grid-cols-1 md:grid-cols-2 px-4 md:px-[5%] lg:px-[10%] gap-5">
        <div className="md:row-span-2 overflow-hidden w-full relative group min-h-[250px] md:min-h-[400px]">
          <img
            src={assets.sub_banner_1}
            alt=""
            className="object-cover absolute w-full h-full group-hover:scale-110 duration-1000 ease-in-out opacity-90 md:opacity-100"
          />
          <div className="absolute top-8 right-4 w-[90%] md:w-[50%] text-black font-normal text-sm lg:text-xl">
            <p className="pb-2">DIAMOND RING</p>
            <p className=" text-3xl lg:text-4xl font-semibold leading-10 lg:leading-12">
              Yellow Gold & Diamond Ring
            </p>
            <button className="my-2 border-b-2 text-[18px] font-semibold cursor-pointer">
              SHOP NOW
            </button>
          </div>
        </div>

        <div className="overflow-hidden w-full relative group min-h-[200px] md:min-h-[250px]">
          <img
            src={assets.sub_banner_3}
            alt=""
            className="w-full h-full object-cover group-hover:scale-110 duration-1000 ease-in-out opacity-90 md:opacity-100"
          />
          <div className="absolute top-8 right-2 w-[90%] xl:w-[40%] text-black font-normal text-sm lg:text-xl">
            <p className="pb-2">DIAMOND BRACELET</p>
            <p className="text-3xl lg:text-4xl font-semibold leading-10 lg:leading-12">
              Infinity Diamond Bracelet
            </p>
            <button className="my-2 border-b-2 text-[18px] font-semibold cursor-pointer">
              SHOP NOW
            </button>
          </div>
        </div>

        <div className="overflow-hidden w-full relative group min-h-[200px] md:min-h-[250px]">
          <img
            src={assets.sub_banner_2}
            alt=""
            className="w-full h-full object-cover group-hover:scale-110 duration-1000 ease-in-out opacity-90 md:opacity-100"
          />
          <div className="absolute top-8 left-4 w-[90%] xl:w-[40%] text-black font-normal text-sm lg:text-xl">
            <p className="pb-2">DIAMOND PENDANT</p>
            <p className="text-3xl lg:text-4xl font-semibold leading-10 lg:leading-12">
              Teardrop Diamond Pendant
            </p>
            <button className="my-2 border-b-2 text-[18px] font-semibold cursor-pointer hover:scale-105 duration-300 ease-in-out">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedGrid;
