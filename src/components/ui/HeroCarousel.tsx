import React, { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  img: string;
  title: string;
  desc: string;
  btnText: string;
  query: string;
};

interface HeroCarouselProps {
  slidesData: Slide[];
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ slidesData }) => {
  const [slides, setSlides] = useState(slidesData);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000 }),
  ]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src =
      "https://via.placeholder.com/1600x600/1E293B/FFFFFF?text=Education+Research+Publication";
  };

  const preloadImage = (url: string) =>
    new Promise((resolve) => {
      const img = new Image();
      img.src = url;
      img.onload = resolve;
      img.onerror = resolve;
    });

  const fetchRandomImage = async (query: string, fallback: string) => {
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          query
        )}&orientation=landscape&per_page=10&client_id=${
          import.meta.env.VITE_UNSPLASH_ACCESS_KEY
        }`
      );
      if (res.ok) {
        const data = await res.json();
        const randomImage =
          data.results && data.results.length > 0
            ? data.results[Math.floor(Math.random() * data.results.length)].urls
                .regular
            : null;
        if (randomImage) await preloadImage(randomImage);
        return randomImage || fallback;
      }
      return fallback;
    } catch {
      return fallback;
    }
  };

  // Load Unsplash images once
  useEffect(() => {
    const fetchAllSlides = async () => {
      const updated = await Promise.all(
        slidesData.map(async (item) => {
          const img = await fetchRandomImage(item.query, item.img);
          return { ...item, img };
        })
      );
      setSlides(updated);
    };
    fetchAllSlides();
  }, [slidesData]);

  // Track current slide index
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <div className="relative w-full">
      <div className="overflow-hidden rounded-lg" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={i} className="flex-[0_0_100%] relative">
              <img
                src={slide.img}
                alt={slide.title}
                onError={handleImageError}
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex flex-col justify-center px-8 md:px-16">
                <div className="max-w-3xl text-white">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white drop-shadow-2xl">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed max-w-2xl drop-shadow-lg">
                    {slide.desc}
                  </p>
                  <Button
                    size="lg"
                    className="text-lg px-8 py-4 font-semibold shadow-2xl hover:bg-[#4a4a6a]"
                    style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  >
                    {slide.btnText}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev Button */}
      <button
        onClick={scrollPrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full shadow-xl transition-transform hover:scale-110 border border-white/20 hover:bg-[#4a4a6a]"
        style={{ backgroundColor: "#373757", color: "#ffffff" }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={32} strokeWidth={2.5} />
      </button>

      {/* Next Button */}
      <button
        onClick={scrollNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full shadow-xl transition-transform hover:scale-110 border border-white/20 hover:bg-[#4a4a6a]"
        style={{ backgroundColor: "#373757", color: "#ffffff" }}
        aria-label="Next slide"
      >
        <ChevronRight size={32} strokeWidth={2.5} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === selectedIndex
                ? "bg-[#4a4a6a] scale-125 shadow-md"
                : "bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
