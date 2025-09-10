import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import AutoPlay from "embla-carousel-autoplay";

const LatestCarousel = ({ slides, renderSlide }) => {
  return (
    <div className="w-full">
      <Carousel
        plugins={[
          AutoPlay({
            delay: 2000,
          }),
        ]}
        className="relative"
      >
        <CarouselContent>
          {slides.map((slide, idx) => (
            <CarouselItem
              key={slide.id || idx}
              className="md:basis-1/2 lg:basis-1/4 w-full"
            >
              {renderSlide(slide)}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 w-20 h-20" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 w-20 h-20" />
      </Carousel>
    </div>
  );
};

export default LatestCarousel;
