import { motion } from "framer-motion";
import { Star, Archive, Package, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const pastIssues = [
  {
    title: "Archived Publications",
    desc: "Access older journals and publications from our archive.",
    img: "/archivedpublication.webp",
    icon: Archive,
  },
  {
    title: "Resolved Delivery Orders",
    desc: "Past issues related to deliveries that were successfully resolved.",
    img: "/resolveddelivery.webp",
    icon: Package,
  },
  {
    title: "Customer Feedback & Complaints",
    desc: "Previously reported issues and their resolutions.",
    img: "/p3.jpeg",
    icon: Users,
  },
  {
    title: "Completed Updates & Revisions",
    desc: "Records of pre and post-publication updates and corrections.",
    img: "/completedupdate.jpg",
    icon: CheckCircle,
  },
];

export default function PastIssue() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${pastIssues[0].img})`,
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
          Past Issues & Archives 📚
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Explore our archived publications, previously resolved service issues, and completed updates for reference and insights.
        </motion.p>
      </section>

      {/* Past Issues Sections */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
          Key Past Issues
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {pastIssues.map((issue, i) => {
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
                    <Icon className="w-8 h-8 text-orange-600" />
                    <h3 className="text-xl font-semibold text-orange-600">{issue.title}</h3>
                  </div>
                  <p className="mt-3 text-gray-700">{issue.desc}</p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex gap-4 flex-wrap">
                    <Button
                      variant="default"
                      className="px-5 py-2 rounded-full bg-[#373757] text-white hover:bg-[#2c2c50]"
                      onClick={() => alert(`View archive for: ${issue.title}`)}
                    >
                      View Archive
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

      {/* Guidance / Insights Section */}
      <section
        className="py-24 px-6 md:px-20 text-white text-center"
        style={{ backgroundColor: "#373757" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Lessons & Insights</h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Archive className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Archived Publications</p>
            <span>Refer to past journals and research for reference</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Package className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Resolved Deliveries</p>
            <span>Insights from successfully completed delivery orders</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm">
            <Users className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Customer Resolutions</p>
            <span>Learn from previously addressed customer issues</span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">User Experiences</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Ms. Richa Sharma", review: "I was able to access old journals effortlessly. Very organized and helpful archive!" },
            { name: "Mr. Karan Singh", review: "Past delivery issues were clearly resolved and documented. Very transparent service." },
            { name: "Dr. Neeta Joshi", review: "Corrections and updates from previous publications are well tracked. Great reference system!" },
          ].map((t, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-8 rounded-2xl shadow-lg bg-white border border-orange-100">
              <Star className="w-8 h-8 text-orange-600 mb-4 mx-auto" />
              <p className="text-gray-700 italic">“{t.review}”</p>
              <h3 className="mt-4 font-semibold text-gray-900">{t.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
