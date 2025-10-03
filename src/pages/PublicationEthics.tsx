import { motion } from "framer-motion";
import { Star, Users, AlertCircle, FileText, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const ethicsTopics = [
  {
    title: "Authorship Disputes",
    desc: "Conflicts regarding contribution, credit, and responsibility among authors.",
    image: "authorshipdispute.jpg",
    icon: Users,
  },
  {
    title: "Data Fabrication & Falsification",
    desc: "Manipulating or inventing data undermines research integrity.",
    image: "/Datafabrication.jpg",
    icon: AlertCircle,
  },
  {
    title: "Reproducibility Concerns",
    desc: "Inability to reproduce experiments threatens the validity of research.",
    image: "/reproducibilityconcern.webp",
    icon: FileText,
  },
  {
    title: "Editorial Misconduct",
    desc: "Bias, favoritism, or unethical behavior in editorial decision-making.",
    image: "/editorialmisconduct.png",
    icon: Shield,
  },
  {
    title: "Peer Review Manipulation",
    desc: "Attempts to influence or bypass proper peer review processes.",
    image: "/peerreviewmanipulation.webp",
    icon: Users,
  },
];

export default function PublicationEthics() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${ethicsTopics[0].image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-4xl md:text-6xl font-bold text-center text-white drop-shadow-2xl"
        >
          Publication Ethics & Integrity ⚖️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Upholding high ethical standards in authorship, peer review, data
          integrity, and editorial practices is crucial for credible research.
        </motion.p>
      </section>

      {/* Ethics Topics Sections */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
          Key Ethics Concerns
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {ethicsTopics.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
              >
                <div className="relative h-64 w-full">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-8 flex flex-col">
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-[#373757]" />
                    <h3 className="text-xl font-semibold text-[#373757]">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-gray-700">{topic.desc}</p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex gap-4 flex-wrap">
                    <Button
                      variant="default"
                      className="px-5 py-2 rounded-full bg-[#373757] text-white hover:bg-[#2c2c50]"
                      onClick={() => alert(`Learn more about: ${topic.title}`)}
                    >
                      Learn More
                    </Button>
                    <Button
                      variant="outline"
                      className="px-5 py-2 rounded-full border-[#373757] text-[#373757] hover:bg-[#373757] hover:text-white"
                      onClick={() =>
                        alert(`Contact support for: ${topic.title}`)
                      }
                    >
                      Contact Support
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Guidance / Solutions Section */}
      <section className="py-24 px-6 md:px-20 bg-[#373757] text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          How We Ensure Ethical Practices
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Shield className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Editorial Oversight</p>
            <span>
              Strict guidelines and monitoring for editorial decision-making
            </span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Users className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Peer Review Integrity</p>
            <span>
              Robust peer review process to prevent manipulation and bias
            </span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <FileText className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Data & Research Ethics</p>
            <span>
              Maintaining authenticity, reproducibility, and accuracy in research
            </span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
          Feedback from Scholars
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Dr. Ayesha Khan",
              review:
                "The publication ethics guidelines ensure transparency and fairness in every article.",
            },
            {
              name: "Prof. Rahul Mehta",
              review:
                "Peer review integrity is maintained rigorously, which boosts trust in the journal.",
            },
            {
              name: "Dr. Priya Reddy",
              review:
                "The system for handling authorship and data concerns is very professional and effective.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl shadow-lg bg-white border border-[#e2e2f0]"
            >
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
