import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Shield, Truck, RefreshCcw } from "lucide-react";

const sections = [
  {
    heading: "Global Reach",
    subheading: "Impact Across Borders",
    desc: "Publishing with our journal ensures your research reaches a global audience, increasing visibility and academic impact.",
    extra: "Indexed in major databases, your work is discoverable by scholars worldwide, amplifying influence.",
    buttons: ["View More", "Explore", "Comment"],
  },
  {
    heading: "Open Access",
    subheading: "Research for Everyone",
    desc: "We provide open-access publishing, making your research freely available and accelerating knowledge dissemination.",
    extra: "Open access guarantees faster impact, broader readership, and increased collaboration opportunities.",
    buttons: ["View More", "Rate Us", "Explore"],
  },
  {
    heading: "Expert Editorial Board",
    subheading: "Quality & Credibility",
    desc: "Our editorial board includes internationally recognized scholars ensuring every publication meets rigorous academic standards.",
    extra: "Each submission undergoes peer-review to maintain objectivity, integrity, and high-quality output.",
    buttons: ["View More", "Comment", "Explore"],
  },
  {
    heading: "Innovative Research",
    subheading: "Encouraging Groundbreaking Work",
    desc: "We welcome interdisciplinary and impactful research, advancing knowledge across all fields.",
    extra: "From original studies to reviews, your work contributes to shaping future research directions.",
    buttons: ["View More", "Explore", "Rate Us"],
  },
];

// Local images from public folder
const heroImage = "/i25.jpg";
const sectionImages = ["/i20.png", "/i21.jpg", "/i24.jpg", "/i16.webp"];

export default function WhyJournal() {
  const [images] = useState(sectionImages);
  const [showMore, setShowMore] = useState(Array(sections.length).fill(false));

  const toggleShowMore = (index: number) => {
    setShowMore((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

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
          Why Choose Our Journal 📚
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Discover the benefits of publishing with ABHIJYOT INTERNATIONAL JOURNAL Publication. Reach a global audience, gain recognition, and contribute to advancing knowledge.
        </motion.p>
      </section>

      {/* Feature Cards / Sections */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-2">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
            >
              <div className="relative h-64 w-full">
                <img
                  src={images[i]}
                  alt={section.heading}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              <div className="p-8 flex flex-col">
                <h3 className="text-xl text-[#373757] font-semibold">{section.subheading}</h3>
                <h2 className="text-3xl font-bold mt-2">{section.heading}</h2>
                <p className="mt-3 text-gray-700">{section.desc}</p>
                {section.extra && showMore[i] && <p className="mt-2 text-gray-600">{section.extra}</p>}

                <div className="mt-4 flex flex-wrap gap-3">
                  {section.buttons.map((btn) => (
                    <Button
                      key={btn}
                      variant={btn === "View More" || btn === "Rate Us" ? "default" : "outline"}
                      onClick={() => btn === "View More" && toggleShowMore(i)}
                      className={`px-5 py-2 rounded-full ${
                        btn === "View More" && showMore[i] ? "bg-[#373757] text-white" : ""
                      }`}
                    >
                      {btn === "View More" && showMore[i] ? "View Less" : btn}
                    </Button>
                  ))}
                </div>
              </div>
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
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">What Our Authors Say</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Dr. Anjali Sharma", review: "Publishing with ABHIJYOT INTERNATIONAL JOURNAL helped my research reach a global audience. Very professional and supportive!" },
            { name: "Prof. Rohit Verma", review: "The peer-review process was quick, fair, and transparent. Highly recommended for all researchers." },
            { name: "Dr. Priya Nair", review: "Open-access model increased visibility and citations for my work. Excellent editorial support!" },
          ].map((r, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-8 rounded-2xl shadow-lg bg-white border border-[#373757]">
              <Star className="w-8 h-8 text-yellow-400 mb-4 mx-auto" />
              <p className="text-gray-700 italic">“{r.review}”</p>
              <h3 className="mt-4 font-semibold text-gray-900">{r.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
