import React, { useContext } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import AutoPlay from "embla-carousel-autoplay";
import { shopContext } from "../context/ShopContext";
import { FaRegHeart } from "react-icons/fa";

const LatestCarousel = () => {
  const { currency, products } = useContext(shopContext);

  const latestProducts = [...products].reverse().slice(0, 10);
  return (
    <div className="w-full">
      <Carousel
        plugins={[
          AutoPlay({
            delay: 3000,
          }),
        ]}
        className="relative"
      >
        <CarouselContent>
          {latestProducts.map((lp) => (
            <CarouselItem
              key={lp.id}
              className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4 w-full"
            >
              <div className="p-2 relative group cursor-pointer overflow-hidden">
                <img
                  src={lp.image[0]}
                  alt={lp.name}
                  className="w-full group-hover:scale-110 object-cover transition-all duration-800 ease"
                />

                <div className="absolute bottom-0 left-0 px-2 bg-white w-full flex flex-col justify-center items-center gap-1 py-2 translate-y-10 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                  <p className="text-gray-500">{lp.brand}</p>
                  <p className="text-xl font-semibold">{lp.name}</p>

                  <div className="flex gap-2 items-center">
                    {lp.onSale && (
                      <p className="text-gray-500 line-through">
                        {currency}
                        {lp.salePrice}
                      </p>
                    )}
                    <p className="font-bold text-lg text-[#ff4500]">
                      {currency}
                      {lp.price}
                    </p>
                  </div>
                  <button className="relative py-2 px-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out cursor-pointer group">
                    Add to Cart
                    {/* <div className="absolute top-0 left-0 w-full h-full bg-red-500 z-20 inset-0"></div> */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[#381460] inset-0"></div>
                    <p className="absolute top-0 left-0 w-full h-full text-white flex justify-center items-center">
                      Add to Cart
                    </p>
                  </button>
                </div>

                <div className="absolute top-4 right-4 rounded-full bg-white p-2 flex justify-center items-center opacity-0 translate-x-10 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease">
                  <FaRegHeart className="text-2xl" />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 w-20 h-20 hidden md:flex" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 w-20 h-20 hidden md:flex" />
      </Carousel>
    </div>
  );
};

export default LatestCarousel;
