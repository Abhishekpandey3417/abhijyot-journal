import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Shield, Truck, RefreshCcw } from "lucide-react";

// Advisory board members with local images
const advisoryMembers = [
  { name: "Dr. Kavita Singh", role: "Chairperson", image: "/kavita.png" },
  { name: "Prof. Arjun Mehta", role: "Senior Advisor", image: "/arjun.jpg" },
  { name: "Dr. Suman Rao", role: "Advisor", image:"/suman.jpg" },
  { name: "Dr. Amit Khanna", role: "Advisor", image: "/amit.png" },
  { name: "Dr. Neha Bansal", role: "Advisor", image: "/neha.jpg" },
];

// Hero image from public folder
const heroImage = "/advisory.png";

export default function AdvisoryBoardCommittee() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[80vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-4xl md:text-6xl font-bold text-center text-white drop-shadow-2xl"
        >
          Meet Our Advisory Board 🎓
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Our advisory board comprises esteemed scholars and industry experts guiding our research direction and ensuring academic excellence.
        </motion.p>
      </section>

      {/* Advisory Members Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
          Our Advisory Board Members
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {advisoryMembers.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-3xl shadow-lg bg-white border border-gray-200"
            >
              <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#373757]">{member.name}</h3>
              <p className="mt-2 text-gray-700">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust / Assurance Section */}
      <section
        className="py-24 px-6 md:px-20 text-white text-center"
        style={{ backgroundColor: "#373757" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Why Scholars Trust Us?</h2>
        <div className="grid gap-12 sm:grid-cols-3">
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Truck className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Global Guidance</p>
            <span>Experts help shape impactful research worldwide</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <RefreshCcw className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Strategic Support</p>
            <span>Advisors provide guidance on research and development</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Shield className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Integrity</p>
            <span>Ensuring ethical and credible advisory practices</span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">What Our Advisors Say</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Dr. Kavita Singh", review: "Being on this advisory board allows me to contribute to shaping research strategies with global impact." },
            { name: "Prof. Arjun Mehta", review: "Collaborating with diverse experts ensures quality and relevance in every project." },
            { name: "Dr. Suman Rao", review: "Guiding young researchers and providing insights has been a fulfilling experience." },
          ].map((t, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-8 rounded-2xl shadow-lg bg-white border border-[#373757]">
              <Star className="w-8 h-8 text-yellow-400 mb-4 mx-auto" />
              <p className="text-gray-700 italic">“{t.review}”</p>
              <h3 className="mt-4 font-semibold text-gray-900">{t.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
