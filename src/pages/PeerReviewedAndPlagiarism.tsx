import { motion } from "framer-motion";
import { Star, FileText, CheckCircle, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const peerReviewTopics = [
  {
    title: "Scientifically Valid Research",
    desc: "Ensuring that studies are methodologically sound and based on rigorous scientific principles.",
    img: "/scientificallyvalid.jpg", // put in /public/gallery/
    icon: FileText,
  },
  {
    title: "Reasonable Conclusions",
    desc: "Drawing conclusions that are well-supported by data and logical analysis.",
    img: "/reasonablecoclusion.png",
    icon: CheckCircle,
  },
  {
    title: "Original & Uncopied Text",
    desc: "Maintaining originality by avoiding plagiarism and properly citing sources.",
    img: "/copyrightlicensing.jpg",
    icon: Shield,
  },
  {
    title: "Appropriate Subject Relevance",
    desc: "Ensuring submitted research is relevant to the journal’s scope and topic areas.",
    img: "/appropriatesubject.jpg",
    icon: FileText,
  },
  {
    title: "Independent Assessment",
    desc: "Critical and unbiased evaluation by reviewers without conflicts of interest.",
    img: "/independentassessment.png",
    icon: Users,
  },
];

export default function PeerReviewAndPlagiarism() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${peerReviewTopics[0].img})`,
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
          Peer Review & Plagiarism ⚖️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Upholding academic integrity through rigorous peer review, originality checks, and unbiased evaluation.
        </motion.p>
      </section>

      {/* Peer Review Topics Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
          Key Principles of Peer Review & Plagiarism Checks
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {peerReviewTopics.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
              >
                <div className="relative h-64 w-full">
                  <img
                    src={topic.img}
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

      {/* Guidance Section */}
      <section className="py-24 px-6 md:px-20 bg-[#373757] text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          Ensuring Integrity & Quality
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Shield className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Plagiarism Checks</p>
            <span>
              All submissions are verified for originality and proper citation
            </span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Users className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Independent Peer Review</p>
            <span>Unbiased evaluation by qualified reviewers ensures quality</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <FileText className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Scientific Validation</p>
            <span>
              Research is assessed for methodological soundness and valid
              conclusions
            </span>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
          Feedback from Researchers
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Dr. Anjali Verma",
              review:
                "The peer review system is rigorous and ensures my work is scientifically sound.",
            },
            {
              name: "Prof. Sameer Kulkarni",
              review:
                "Plagiarism checks make me confident in the originality of published research.",
            },
            {
              name: "Dr. Meera Iyer",
              review:
                "Independent assessment by reviewers adds credibility and reliability to the research.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl shadow-lg bg-white border border-[#373757]/20"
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
