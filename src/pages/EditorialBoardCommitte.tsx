import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Shield, Truck, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const editorialMembers = [
  { name: "Dr. Anjali Sharma", role: "Editor-in-Chief", image: "/anjali.jpg" },
  { name: "Prof. Rohit Verma", role: "Associate Editor", image: "/rohit.webp" },
  { name: "Dr. Priya Nair", role: "Senior Editor", image: "/priya.jpg" },
  { name: "Dr. Sanjay Gupta", role: "Editorial Board Member", image: "/sanjay.jpg" },
  { name: "Dr. Meera Kapoor", role: "Editorial Board Member", image: "/meera.jpg" },
];

// Hero image from public folder
const heroImage = "/editorial.jpg";

export default function EditorialBoardCommittee() {
  const [showMore, setShowMore] = useState(Array(editorialMembers.length).fill(false));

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
          className="relative text-4xl md:text-6xl font-bold text-center drop-shadow-2xl text-white"
        >
          Meet Our Editorial Board 🏛️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Our board of international scholars ensures high-quality, credible, and impactful research is published with integrity and excellence.
        </motion.p>
      </section>

      {/* Editorial Members Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
          Our Esteemed Members
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {editorialMembers.map((member, i) => (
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
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Why Authors Trust Us?</h2>
        <div className="grid gap-12 sm:grid-cols-3">
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Truck className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Global Exposure</p>
            <span>Reach international readers & scholars</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <RefreshCcw className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Fast Review</p>
            <span>Rapid and fair peer-review process</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Shield className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Integrity</p>
            <span>Ethical and transparent publishing</span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">What Our Scholars Say</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Dr. Anjali Sharma", review: "Being part of this editorial board has allowed me to shape the future of academic publishing with credibility and integrity." },
            { name: "Prof. Rohit Verma", review: "The rigorous peer-review system ensures only high-quality research is published, making our work impactful globally." },
            { name: "Dr. Priya Nair", review: "Collaborating with international scholars and ensuring ethical publishing has been an enriching experience." },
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
