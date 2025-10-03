import { motion } from "framer-motion";
import { Star, Shield, Truck, RefreshCcw } from "lucide-react";

// Reviewer board members with local images
const reviewerMembers = [
  { name: "Dr. Ramesh Iyer", role: "Chief Reviewer", image: "/ramesh.webp" },
  { name: "Dr. Shalini Gupta", role: "Senior Reviewer", image: "/shalinii.jpg" },
  { name: "Prof. Vikram Desai", role: "Reviewer", image: "/vikram.jpg" },
  { name: "Dr. Ananya Rao", role: "Reviewer", image: "/ananya.jpg" },
  { name: "Dr. Karan Mehta", role: "Reviewer", image: "/karan.webp" },
];

// Hero image from public folder
const heroImage = "/reviwer.png";

export default function ReviewerBoardCommittee() {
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
          Meet Our Reviewer Board 📝
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Our reviewer board consists of experts ensuring high-quality peer review, rigorous evaluation, and constructive feedback for all submissions.
        </motion.p>
      </section>

      {/* Reviewer Members Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
          Our Esteemed Reviewers
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {reviewerMembers.map((member, i) => (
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
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Why Authors Value Our Reviewers?</h2>
        <div className="grid gap-12 sm:grid-cols-3">
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Truck className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Expert Evaluation</p>
            <span>Detailed and constructive peer-review process</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <RefreshCcw className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Timely Feedback</p>
            <span>Ensures quick and fair review turnaround</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Shield className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Integrity</p>
            <span>Transparent and unbiased evaluation</span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">What Our Reviewers Say</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Dr. Ramesh Iyer", review: "Being part of the reviewer board allows me to contribute to maintaining academic quality and standards." },
            { name: "Dr. Shalini Gupta", review: "Providing detailed peer reviews helps authors improve their research and ensures credibility." },
            { name: "Prof. Vikram Desai", review: "Working with a diverse set of submissions is enriching and keeps me up-to-date with the latest research." },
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
