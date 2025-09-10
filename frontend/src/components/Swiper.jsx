// import Swiper core and required modules
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  EffectFade,
  Autoplay,
} from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import { assets } from "../assets/assets";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

export default function CustomSwiper() {
  const Slides = [
    { id: 1, image: assets.shop_image, content: "Slide 1" },
    { id: 2, image: assets.shop_image, content: "Slide 2" },
    { id: 3, image: assets.shop_image, content: "Slide 3" },
    { id: 4, image: assets.shop_image, content: "Slide 4" },
  ];

  return (
    <div className="relative w-full rounded-xl h-[80vh] flex items-center">
      <Swiper
        modules={[Navigation, Pagination, A11y, EffectFade, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        pagination={{
          clickable: true,
          el: ".pagination-vertical",
          verticalClass: "pagination-vertical",
        }}
        className="w-full h-full"
      >
        {Slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="grid grid-cols-2 h-full rounded-xl shadow-lg">
              <img src={slide.image} alt="" className="" />
              <h2 className="text-2xl font-extrabold text-[#381460] drop-shadow-lg">
                {slide.content}
              </h2>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom navigation buttons */}
        {/* <div className="absolute top-1/2 right-10 flex flex-col -translate-y-1/2 z-20 gap-5">
          <div className="swiper-button-prev-custom w-8 h-8 flex items-center justify-center bg-white/80 rounded-full shadow hover:bg-[#381460] hover:text-white transition-all duration-200 cursor-pointer">
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <div className="swiper-button-next-custom w-8 h-8 flex items-center justify-center bg-white/80 rounded-full shadow hover:bg-[#381460] hover:text-white transition-all duration-200 cursor-pointer">
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div> */}
      </Swiper>

      {/* Vertical pagination on the right */}
      <div className="pagination-vertical absolute top-1/2 -translate-y-1/2"></div>
    </div>
  );
}
