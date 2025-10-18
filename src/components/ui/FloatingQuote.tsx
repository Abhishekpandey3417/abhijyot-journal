import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

interface Member {
  name: string;
  role: string;
  image: string;
}

const teamMembers: Member[] = [
  { name: "Patron Mr. Arun Kumar Pandey", role: "Retired Drafts Man Department of AIHSC & archaeology", image: "/sanjay.jpg" },
  { name: "Dr. Abhishek Kumar Pandey", role: "Editor-in-Chief", image: "/shalinii.jpg" },
  { name: "Dr. Sonal Sharma ", role: "Department of Education,Central University of Gujarat", image: "/suman.jpg" },
  { name: "Dr. Vaibhav Jaiswal", role: "Faculty of Ayurveda and Institute of Medical Science", image: "/rohit.webp" },
  { name: "Dr. Ramprawesh Singh Gautam", role: "Department of Statistics,University of Delhi", image: "/vikram.jpg" },
  { name: "Dr. Vikash Kumar Singh", role: "Department of AIHSC & archeology,BHU", image: "/vikram.jpg" },
  { name: "Dr. Shaybal Chanda", role: "Department of Physical education and Sports science", image: "/vikram.jpg" },
  { name: "Prof. Bed Raj Acharya", role: "Professor of Mathematics,Nepal University", image: "/vikram.jpg" },
  { name: "Dr. Shiva Prasad Adhikari", role: "Devision Chief Agriculture Development Bank Kathmandu Nepal", image: "/vikram.jpg" },
  { name: "Mr. Varun kumar Pandey", role: "Assistant Professor BITE,Babatpur, Varanasi", image: "/vikram.jpg" },
  { name: "Dr. Anupam Priyadarshi", role: "Department of Mathematics,Institute of Science,BHU", image: "/vikram.jpg" },
];

export default function TeamCarousel() {
  const loopMembers = [...teamMembers, ...teamMembers];
  const controls = useAnimation();
  const [isPaused, setIsPaused] = useState(false);

  const startAnimation = async () => {
    await controls.start({
      x: ["0%", "-50%"],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 25,
        ease: "linear",
      },
    });
  };

  useEffect(() => {
    startAnimation();
  }, []);

  const handleMouseEnter = () => {
    setIsPaused(true);
    controls.stop();
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    startAnimation();
  };

  return (
    <div className="flex flex-col items-center justify-center my-12 space-y-8">
      {/* Carousel Section */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div className="flex gap-8 px-4" animate={controls}>
          {loopMembers.map((member, index) => (
            <div
              key={index}
              className="relative w-72 sm:w-80 md:w-96 h-80 rounded-2xl overflow-hidden shadow-lg flex-shrink-0 bg-gray-100 group"
            >
              {/* High-quality Image */}
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Gradient Overlay for better text visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

              {/* Text Overlay */}
              <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center text-white text-center px-4">
                <h3 className="text-2xl font-semibold drop-shadow-md">{member.name}</h3>
                <p className="text-lg mt-1 opacity-90">{member.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative underline */}
      <div className="w-32 h-1 rounded-full animate-pulse bg-[#373757]"></div>
    </div>
  );
}
