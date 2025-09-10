import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Policies from "../components/Policies";
import FeaturedGrid from "../components/FeaturedGrid";
import LatestProducts from "../components/LatestProducts";
import { assets } from "../assets/assets";
import FeaturedProducts from "../components/FeaturedProducts";
import Banner from "@/components/Banner";
import EmblaCarousel from "../components/EmblaCarousel";
import Newsletter from "@/components/Newsletter";

const OPTIONS = { align: "start" };
const SLIDE_COUNT = 5;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

const Home = () => {
  const images = [
    {
      id: 1,
      image: assets.cat_1,
      title: "Flower Necklace",
      items: 10,
    },
    {
      id: 2,
      image: assets.cat_2,
      title: "Rose Gold Ring",
      items: 6,
    },
    {
      id: 3,
      image: assets.cat_3,
      title: "Drop Earrings",
      items: 5,
    },
    {
      id: 4,
      image: assets.cat_4,
      title: "Butterfly Pendant",
      items: 2,
    },
    {
      id: 5,
      image: assets.cat_5,
      title: "Diamond Ring",
      items: 8,
    },
  ];

  const banners = [
    {
      id: 1,
      title: "Women's Rose Gold Necklace",
      subtitle: "Stylish Necklace",
      src: assets.cms_banner_1,
    },
    {
      id: 2,
      title: "Rose Gold Ring For Women",
      subtitle: "Elegant Ring",
      src: assets.cms_banner_2,
    },
  ];

  return (
    <div>
      <Hero />
      <Policies />
      <FeaturedGrid />
      <LatestProducts />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-10 m-10 lg:m-20">
        {images.map((img) => (
          <div
            key={img.id}
            className="relative overflow-hidden group cursor-pointer"
          >
            <img
              src={img.image}
              alt={img.title}
              className="w-full group-hover:scale-110 transition-all duration-800 ease-in-out"
            />
            <div className="absolute top-0 right-0 w-full h-full bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-800"></div>
            <div className="absolute bottom-5 left-0 w-3/4 p-5 bg-white">
              <h2 className="text-2xl font-semibold">{img.title}</h2>
              <p>{img.items} Items</p>
            </div>
          </div>
        ))}
      </div>

      <FeaturedProducts />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20 mx-0 lg:mx-10 xl:mx-20">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="relative cursor-pointer overflow-hidden group w-full"
          >
            <img
              src={banner.src}
              alt={banner.title}
              className="w-full group-hover:scale-110 transition-all duration-800 ease-in-out"
            />
            <div className="absolute top-1/2 left-5 transform -translate-y-1/2 p-5 w-3/4 lg:w-1/2 my-2">
              <p className="text-md xl:text-2xl">{banner.subtitle}</p>
              <h2 className="text-2xl xl:text-5xl font-bold">{banner.title}</h2>
              <button className="my-5 border-b-2 text-[18px] font-semibold cursor-pointer">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <Banner />

      {/* <EmblaCarousel slides={SLIDES} options={OPTIONS} /> */}
      {/* <EmblaCarousel
        slides={images.map((img) => (
          <div
            key={img.id}
            className="relative overflow-hidden group cursor-pointer"
          >
            <img
              src={img.image}
              alt={img.title}
              className="w-full group-hover:scale-110 transition-all duration-800 ease-in-out"
            />
            <div className="absolute top-0 right-0 w-full h-full bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-800"></div>
            <div className="absolute bottom-5 left-0 w-3/4 p-5 bg-white">
              <h2 className="text-2xl font-semibold">{img.title}</h2>
              <p>{img.items} Items</p>
            </div>
          </div>
        ))}
        options={{ loop: true }}
      /> */}
    </div>
  );
};

export default Home;
