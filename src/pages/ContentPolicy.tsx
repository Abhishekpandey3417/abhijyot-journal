/*import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Shield,
  Ban,
  Lock,
  FileText,
  Copyright,
  CheckCircle,
  RefreshCcw,
  UserCheck,
} from "lucide-react";

const UNSPLASH_ACCESS_KEY = "Fj0hHt81Il_A67rNH_L8co2Xz4gC0_XWdY3ebETPQqg";

const sections = [
  {
    title: "Scope of Policy",
    desc: "This policy defines the rules and responsibilities for all contributors, ensuring ethical and transparent publishing practices.",
    query: "policy document scope governance",
    icon: BookOpen,
  },
  {
    title: "Ownership & Copyright",
    desc: "Authors retain copyright of their work while granting the journal rights for distribution and preservation.",
    query: "copyright law academic ownership",
    icon: Copyright,
  },
  {
    title: "Acceptable Use of Files",
    desc: "Files shared with the journal must be used strictly for scholarly purposes and comply with publication guidelines.",
    query: "file usage academic publishing",
    icon: FileText,
  },
  {
    title: "Prohibited Activities",
    desc: "Any form of data manipulation, plagiarism, misrepresentation, or misuse of published content is strictly forbidden.",
    query: "prohibited activities law policy",
    icon: Ban,
  },
  {
    title: "File Security",
    desc: "We enforce strict measures to maintain the confidentiality, authenticity, and security of submitted manuscripts.",
    query: "cyber security file protection",
    icon: Lock,
  },
  {
    title: "Citation & References",
    desc: "All sources must be properly cited, following the journal’s referencing style to maintain academic integrity.",
    query: "citation reference academic writing",
    icon: Shield,
  },
  {
    title: "Policy Enforcement",
    desc: "Violations of this policy may lead to rejection of manuscripts, retraction of published articles, or other corrective actions.",
    query: "law enforcement compliance policy",
    icon: CheckCircle,
  },
  {
    title: "Review & Updates",
    desc: "The policy is reviewed periodically to ensure it aligns with international publishing standards and evolving research needs.",
    query: "policy review update governance",
    icon: RefreshCcw,
  },
  {
    title: "Author Responsibility",
    desc: "Authors are accountable for the accuracy of their submissions and adherence to ethical publishing standards.",
    query: "author responsibility academic integrity",
    icon: UserCheck,
  },
];

export default function ContentPolicy() {
  const [images, setImages] = useState<string[]>([]);
  const fallbackImages = Array(sections.length).fill("/fallback-research.jpg");

  useEffect(() => {
    async function fetchImages() {
      try {
        const loaded: string[] = [];
        for (const section of sections) {
          const res = await fetch(
            `https://api.unsplash.com/photos/random?query=${encodeURIComponent(
              section.query
            )}&orientation=landscape`,
            {
              headers: {
                Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
                "Accept-Version": "v1",
              },
            }
          );
          if (!res.ok) {
            loaded.push("/fallback-research.jpg");
            continue;
          }
          const data = await res.json();
          loaded.push(data.urls?.regular || "/fallback-research.jpg");
        }
        setImages(loaded);
      } catch {
        setImages(fallbackImages);
      }
    }
    fetchImages();
  }, []);

  return (
    <>
    
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${images[0] || fallbackImages[0]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white text-center drop-shadow-2xl"
        >
          Content Policy 📜
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Clear rules to safeguard originality, ensure fairness, and maintain
          academic integrity in publishing.
        </motion.p>
      </section>


      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200"
              >
                <div className="relative h-56 w-full">
                  <img
                    src={images[i] || fallbackImages[i]}
                    alt={sec.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-orange-600" />
                    <h3 className="text-xl font-semibold text-orange-600">
                      {sec.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-gray-700">{sec.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      
      <section className="py-16 px-6 md:px-20 bg-orange-600 text-white text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Commitment to Ethical Publishing
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6">
          Our content policy ensures fairness, protects author rights, and
          maintains academic standards for every submission.
        </p>
      </section>
    </>
  );
} */

import { motion } from "framer-motion";
import {
  BookOpen,
  Shield,
  Ban,
  Lock,
  FileText,
  Copyright,
  CheckCircle,
  RefreshCcw,
  UserCheck,
} from "lucide-react";

// 🔹 Local Images (put them inside /public/policy/ e.g., public/policy/scope.jpg)
const localImages = [
  "/scopeofpolicy.jpg",         // Scope of Policy
  "/copyrightlicensing.jpg",     // Ownership & Copyright
  "/acceptableusepolicy.png",         // Acceptable Use of Files
  "/prohibited.webp",    // Prohibited Activities
  "/personalsecurity.jpg",      // File Security
  "/citation.jpg",      // Citation & References
  "/customersupport.jpg",   // Policy Enforcement
  "/reviwer.png",        // Review & Updates
  "/authorresponsibility.jpeg",        // Author Responsibility
];

const sections = [
  {
    title: "Scope of Policy",
    desc: "This policy defines the rules and responsibilities for all contributors, ensuring ethical and transparent publishing practices.",
    icon: BookOpen,
  },
  {
    title: "Ownership & Copyright",
    desc: "Authors retain copyright of their work while granting the journal rights for distribution and preservation.",
    icon: Copyright,
  },
  {
    title: "Acceptable Use of Files",
    desc: "Files shared with the journal must be used strictly for scholarly purposes and comply with publication guidelines.",
    icon: FileText,
  },
  {
    title: "Prohibited Activities",
    desc: "Any form of data manipulation, plagiarism, misrepresentation, or misuse of published content is strictly forbidden.",
    icon: Ban,
  },
  {
    title: "File Security",
    desc: "We enforce strict measures to maintain the confidentiality, authenticity, and security of submitted manuscripts.",
    icon: Lock,
  },
  {
    title: "Citation & References",
    desc: "All sources must be properly cited, following the journal’s referencing style to maintain academic integrity.",
    icon: Shield,
  },
  {
    title: "Policy Enforcement",
    desc: "Violations of this policy may lead to rejection of manuscripts, retraction of published articles, or other corrective actions.",
    icon: CheckCircle,
  },
  {
    title: "Review & Updates",
    desc: "The policy is reviewed periodically to ensure it aligns with international publishing standards and evolving research needs.",
    icon: RefreshCcw,
  },
  {
    title: "Author Responsibility",
    desc: "Authors are accountable for the accuracy of their submissions and adherence to ethical publishing standards.",
    icon: UserCheck,
  },
];

export default function ContentPolicy() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${localImages[0]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white text-center drop-shadow-2xl"
        >
          Content Policy 📜
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Clear rules to safeguard originality, ensure fairness, and maintain
          academic integrity in publishing.
        </motion.p>
      </section>

      {/* Sections */}
      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200"
              >
                <div className="relative h-56 w-full">
                  <img
                    src={localImages[i]}
                    alt={sec.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-[#373757]" />
                    <h3 className="text-xl font-semibold text-[#373757]">
                      {sec.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-gray-700">{sec.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-16 px-6 md:px-20 bg-[#373757] text-white text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Commitment to Ethical Publishing
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6">
          Our content policy ensures fairness, protects author rights, and
          maintains academic standards for every submission.
        </p>
      </section>
    </>
  );
}
