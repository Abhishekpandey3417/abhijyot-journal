import { motion } from "framer-motion";
import { Star, BookOpen, Package, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const specialIssues = [
  {
    title: "Thematic Editions",
    desc: "Explore issues dedicated to specific themes or research areas.",
    img: "thematicedition.jpg", // put your downloaded image in public/special/
    icon: BookOpen,
  },
  {
    title: "Limited Release Publications",
    desc: "Access limited edition journals and rare research publications.",
    img: "/limitedreleased.jpg",
    icon: Award,
  },
  {
    title: "Featured Research Highlights",
    desc: "Special issues showcasing top research contributions and breakthroughs.",
    img: "/featureresearched.jpg",
    icon: Users,
  },
  {
    title: "Collaborative Issues",
    desc: "Special issues created in collaboration with renowned researchers or institutions.",
    img: "/p2.jpg",
    icon: Package,
  },
];

export default function SpecialIssue() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${specialIssues[0].img})`,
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
          Special Issues & Limited Editions 🌟
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Discover special and thematic publications, limited edition journals, and collaborative research highlights curated for scholars.
        </motion.p>
      </section>

      {/* Special Issues Sections */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
          Featured Special Issues
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {specialIssues.map((issue, i) => {
            const Icon = issue.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
              >
                <div className="relative h-64 w-full">
                  <img
                    src={issue.img}
                    alt={issue.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-8 flex flex-col">
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-[#373757]" />
                    <h3 className="text-xl font-semibold text-[#373757]">{issue.title}</h3>
                  </div>
                  <p className="mt-3 text-gray-700">{issue.desc}</p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex gap-4 flex-wrap">
                    <Button
                      variant="default"
                      className="px-5 py-2 rounded-full bg-[#373757] text-white hover:bg-[#2c2c50]"
                      onClick={() => alert(`View special issue: ${issue.title}`)}
                    >
                      View Issue
                    </Button>
                    <Button
                      variant="outline"
                      className="px-5 py-2 rounded-full border-[#373757] text-[#373757] hover:bg-[#373757] hover:text-white"
                      onClick={() => alert(`Contact support for: ${issue.title}`)}
                    >
                      Contact Support
                    </Button>
                    <Button
                      variant="default"
                      className="px-5 py-2 rounded-full bg-[#373757] text-white hover:bg-[#2c2c50]"
                      onClick={() => alert(`Download PDF for: ${issue.title}`)}
                    >
                      Download PDF
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-24 px-6 md:px-20 bg-[#373757] text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Highlights & Insights</h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <BookOpen className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Thematic Editions</p>
            <span>Special issues focused on selected research themes</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Award className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Limited Releases</p>
            <span>Rare and limited edition journals for exclusive research</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Users className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Collaborative Works</p>
            <span>Special issues created in partnership with experts and institutions</span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">User Feedback</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[{ name: "Dr. Anjali Rao", review: "Special issues are very well-curated and thematic. Extremely useful for focused research." },
            { name: "Mr. Vikram Desai", review: "Limited editions gave me access to unique journals not available elsewhere. Excellent!" },
            { name: "Ms. Simran Kaur", review: "Collaborative publications with top researchers are very insightful and inspiring." }].map((t, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-8 rounded-2xl shadow-lg bg-white border border-[#373757]">
              <Star className="w-8 h-8 text-[#373757] mb-4 mx-auto" />
              <p className="text-gray-700 italic">“{t.review}”</p>
              <h3 className="mt-4 font-semibold text-gray-900">{t.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
