// src/pages/FAQ.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Book, Lightbulb, Globe } from "lucide-react";

const faqs = [
  {
    question: "📚 What types of publications does ABHIJYOT INTERNATIONAL JOURNAL offer?",
    answer: (
      <>
        <p className="mb-3">
          AD ABHIJYOT PUBLICATION offers a wide range of academic publications including:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Peer-reviewed journals in multiple disciplines</li>
          <li>Conference proceedings and white papers</li>
          <li>Educational books and research manuals</li>
          <li>Special thematic volumes and case studies</li>
        </ul>
      </>
    ),
  },
  {
    question: "💡 How can I submit my research paper?",
    answer: (
      <>
        <p className="mb-3">
          Submitting your manuscript is easy and streamlined:
        </p>
        <ul className="list-decimal pl-5 space-y-1">
          <li>Create an account on our submission portal.</li>
          <li>Follow the submission guidelines for formatting.</li>
          <li>Upload your manuscript along with any supplementary material.</li>
          <li>Our editorial team will review and get back to you within 2-4 weeks.</li>
        </ul>
      </>
    ),
  },
  {
    question: "🌐 Who can publish with ABHIJYOT International journal?",
    answer: (
      <>
        <p className="mb-3">
          We welcome researchers, academicians, and students globally:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>University professors and researchers</li>
          <li>Graduate and postgraduate students</li>
          <li>Independent scholars and industry experts</li>
          <li>Anyone with authentic, original academic content</li>
        </ul>
      </>
    ),
  },
  {
    question: "🔍 How is peer review conducted?",
    answer: (
      <>
        <p className="mb-3">
          Every submission undergoes a rigorous peer-review process to ensure quality and authenticity:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Initial screening by editors</li>
          <li>Double-blind peer review by subject experts</li>
          <li>Feedback and revisions if required</li>
          <li>Final approval for publication and indexing</li>
        </ul>
      </>
    ),
  },
  {
    question: "🌟 How do I stay updated with new updations?",
    answer: (
      <>
        <p className="mb-3">
          You can stay connected in multiple ways:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Subscribe to our newsletter for regular updates</li>
          <li>Follow our social media channels</li>
          <li>Check our website for the latest issues and calls for papers</li>
        </ul>
        <p className="mt-3 font-semibold text-[#373757]">
          📢 Knowledge is best shared — stay informed and expand your academic reach!
        </p>
      </>
    ),
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-orange-100 flex flex-col items-center py-20 px-6 md:px-12 overflow-hidden">
      {/* Floating Background Icons */}
      <motion.div
        className="absolute top-24 right-24 text-[#373757]/20"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
      >
        <Book size={200} />
      </motion.div>
      <motion.div
        className="absolute bottom-16 left-16 text-[#373757]/30"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <Lightbulb size={90} />
      </motion.div>
      <motion.div
        className="absolute top-40 left-1/4 text-[#373757]/30"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <Globe size={70} />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-[#373757] mb-12 text-center relative"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        📖 Frequently Asked Questions
        <motion.div
          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 w-32 bg-gradient-to-r from-[#2c2c50] via-[#373757] to-[#2c2c50] rounded-full shadow-md"
          animate={{ width: ["0px", "120px", "80px", "100px"] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
      </motion.h1>

      {/* FAQ Cards */}
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="border border-[#373757]/50 rounded-2xl shadow-md bg-white/70 backdrop-blur-lg overflow-hidden hover:shadow-[#373757]/20 transition transform hover:scale-[1.01]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Question */}
            <button
              className="w-full flex justify-between items-center px-6 py-5 text-left"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-lg md:text-xl font-semibold text-gray-800">
                {faq.question}
              </span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={24} className="text-[#373757]" />
              </motion.div>
            </button>

            {/* Answer */}
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  className="px-6 pb-6 text-gray-700 leading-relaxed text-base"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
