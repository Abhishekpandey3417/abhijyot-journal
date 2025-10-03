import React from "react";
import { motion } from "framer-motion";

interface Quote {
  
  image: string; // ✅ Local image path
}

const quotes: Quote[] = [
  {
  
  
    image: "/i10.jpg", // ✅ stored inside public/quotes/
  },
  {
    
  
    image: "/i11.jpg",
  },
  {
  
  
    image: "/i11.jpg",
  },
  {
  
  
    image: "/i13.jpg",
  },
];

export default function QuoteCarousel() {
  // Duplicate images for seamless loop
  const loopQuotes = [...quotes, ...quotes];

  return (
    <div className="flex flex-col items-center justify-center my-12 space-y-8">
      {/* Continuous horizontal carousel */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, repeatType: "loop", duration: 20, ease: "linear" }}
        >
          {loopQuotes.map((quote, index) => (
            <div
              key={index}
              className="relative w-72 sm:w-80 md:w-96 h-64 rounded-xl overflow-hidden shadow-2xl flex-shrink-0"
            >
              <img
                src={quote.image}
                alt="Quote Background"
                className="w-full h-full object-cover brightness-75"
              />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                
                
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative underline */}
      <div className="w-24 h-1 rounded-full animate-pulse bg-[#373757]"></div>

    </div>
  );
}
