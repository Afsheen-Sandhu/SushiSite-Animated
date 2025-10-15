"use client";
import Image from "next/image";
import { Button } from "../ui/button";

interface Slide {
  id: number;
  image: string;
  title: string;
}

export function HeroSlide({ slide, isActive }: { slide: Slide; isActive: boolean }) {
  return (
    <div
      className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ${
        isActive ? "opacity-100 z-10" : "opacity-0 z-0"
      }`}
    >
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        priority={isActive}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlay + Text */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start text-start px-6 sm:px-8 lg:px-16">
        <h2
          className="text-white font-bold leading-tight 
                     text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl 
                     max-w-[90%] sm:max-w-[700px] md:max-w-[800px]"
        >
          {slide.title}
        </h2>

        <Button
          className="mt-5 sm:mt-6 lg:mt-8 bg-white text-pink-600 px-6 sm:px-8 lg:px-10 lg:py-8 py-2.5 sm:py-3.5 text-sm sm:text-base lg:text-lg 
                     rounded-full hover:bg-pink-600 hover:text-white transition-all shadow-lg"
        >
          Order Now
        </Button>
      </div>
    </div>
  );
}
