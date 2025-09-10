import { shopContext } from "@/context/ShopContext";
import React, { useContext } from "react";

const FeaturedProducts = () => {
  const { currency, products } = useContext(shopContext);

  const featuredProducts = [...products]
    .reverse()
    .filter((product) => product.featured);

  return (
    <div className="my-10">
      <h1 className="text-center text-4xl font-semibold mt-10 mb-5">
        Featured Products
      </h1>
      <p className="text-center text-gray-500 mb-10">
        {" "}
        Check out our featured products{" "}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center gap-10 mx-10">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="relative group cursor-pointer overflow-hidden"
          >
            <img src={product.image[0]} alt={product.name} />

            <div className="absolute bottom-0 left-0 px-2 bg-white w-full flex flex-col justify-center items-center gap-1 py-2 translate-y-10 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
              <p className="text-gray-500">{product.brand}</p>
              <p className="text-xl font-semibold">{product.name}</p>

              <div className="flex gap-2 items-center">
                {product.onSale && (
                  <p className="text-gray-500 line-through">
                    {currency}
                    {product.salePrice}
                  </p>
                )}
                <p className="font-bold text-lg text-[#ff4500]">
                  {currency}
                  {product.price}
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
