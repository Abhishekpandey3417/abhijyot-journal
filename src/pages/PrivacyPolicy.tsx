import { motion } from "framer-motion";
import {
  Shield,
  Database,
  Lock,
  UserCheck,
  Share2,
  FileText,
  RefreshCcw,
  Mail,
  Info,
} from "lucide-react";

// 🔹 Local images (place inside /public/privacy/)
const localImages = [
  "/independentassessment.png",   // Introduction
  "/Datafabrication.jpg", // Data Collection
  "/copyrightlicensing.jpg",       // Purpose of Data Use
  "/customerfeedback.jpg",       // File Storage & Security
  "/personalsecurity.jpg",       // Personal Security
  "/sharinganddisclosure.webp",        // Sharing & Disclosure
  "/colorservices.webp",    // User Rights
  "/completedupdate.jpg", // Policy Updates
  "/reviwer.png",        // Contact Information
];

const sections = [
  {
    title: "Introduction",
    desc: "We are committed to safeguarding your privacy and ensuring the security of your personal information in all publishing activities.",
    icon: Info,
  },
  {
    title: "Data Collection",
    desc: "We collect only the necessary information such as name, email, affiliation, and manuscript details to process submissions.",
    icon: Database,
  },
  {
    title: "Purpose of Data Use",
    desc: "The collected information is used to manage submissions, communicate with authors, and improve our editorial services.",
    icon: FileText,
  },
  {
    title: "File Storage & Security",
    desc: "All files and data are stored on secure servers with strict access controls to prevent unauthorized access or loss.",
    icon: Lock,
  },
  {
    title: "Personal Security",
    desc: "We prioritize the protection of personal details and do not sell or misuse personal information under any circumstance.",
    icon: Shield,
  },
  {
    title: "Sharing & Disclosure",
    desc: "Data is shared only with trusted partners and reviewers as necessary, ensuring confidentiality and ethical handling.",
    icon: Share2,
  },
  {
    title: "User Rights (GDPR & CCPA)",
    desc: "Under GDPR and CCPA, users can access, correct, delete, or restrict the use of their data. Users can also opt-out of data sale or marketing communications.",
    icon: UserCheck,
  },
  {
    title: "Policy Updates",
    desc: "This privacy policy is reviewed and updated regularly to align with global data protection standards, including GDPR and CCPA requirements.",
    icon: RefreshCcw,
  },
  {
    title: "Contact Information",
    desc: "For privacy-related queries or concerns, contact us via email at privacy@journal.org.",
    icon: Mail,
  },
];

export default function PrivacyPolicy() {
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
          Privacy Policy 🔒
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Your trust matters. Learn how we collect, use, and protect your data
          throughout the publishing process.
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
          Protecting Your Privacy
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6">
          We are dedicated to handling your personal data with transparency and
          responsibility. Your information is safe with us.
        </p>
        <a
          href="mailto:privacy@journal.org"
          className="inline-block px-6 py-3 bg-white text-[#373757] font-semibold rounded-full shadow hover:bg-gray-100"
        >
          Contact Privacy Team
        </a>
      </section>
    </>
  );
}
