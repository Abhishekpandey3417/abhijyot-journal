/*import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  FileText,
  FileCheck,
  Users,
  Clipboard,
  Download,
} from "lucide-react";

const sections = [
  {
    title: "Welcome Message",
    desc: "Welcome to our manuscript submission portal. We encourage high-quality research contributions and are committed to guiding authors through a smooth submission process.",
    icon: BookOpen,
    img: "/welcome.jpg",
  },
  {
    title: "Submission Guidelines",
    desc: "Authors must follow detailed formatting and style instructions. This includes word count, reference format, figure/table requirements, and manuscript structure.",
    icon: Clipboard,
    img: "/authorshipdispute.jpg",
  },
  {
    title: "Manuscript Types",
    desc: "We accept research articles, review articles, short communications, and case studies. Authors should select the type that best fits their research content.",
    icon: FileText,
    img: "/types.png",
  },
  {
    title: "Ethical & Legal Requirements",
    desc: "Submissions must be plagiarism-free, uphold authorship integrity, respect participant consent, and comply with applicable legal and ethical standards.",
    icon: FileCheck,
    img: "/userright.png",
  },
  {
    title: "Peer Review Process",
    desc: "All manuscripts undergo rigorous peer review to ensure scientific quality. Reviewers provide constructive feedback for improvement before publication.",
    icon: Users,
    img: "/reviwer.png",
  },
  {
    title: "Submission Process",
    desc: "Upload your manuscript files via our online submission portal, complete the required author information, and confirm your submission.",
    icon: FileText,
    img: "/sharinganddisclosure.webp",
  },
  {
    title: "Author Guidelines (PDF)",
    desc: "Download our detailed author guidelines in PDF format to ensure compliance with journal requirements, formatting, and ethical standards.",
    icon: Download,
    img: "/editorial.jpg",
    link: "/customerfeedback.jpg",
  },
  {
    title: "Formatting Requirements",
    desc: "Ensure your manuscript follows the journal’s formatting standards including headings, subheadings, references, figures, and tables.",
    icon: FileText,
    img: "/formatingrequirement.png",
  },
  {
    title: "Cover Letter Guidelines",
    desc: "Authors may submit a cover letter summarizing the manuscript’s significance and relevance to the journal.",
    icon: Clipboard,
    img: "/customersupport.jpg",
  },
  {
    title: "Conflict of Interest",
    desc: "All potential conflicts of interest must be disclosed to maintain transparency and integrity in publishing.",
    icon: FileCheck,
    img: "/conflictinterest.jpg",
  },
  {
    title: "Copyright & Licensing",
    desc: "Authors retain copyright while granting the journal rights for publication. Licensing terms are clearly defined.",
    icon: BookOpen,
    img: "/copyrightlicensing.jpg",
  },
  {
    title: "Data Availability Statement",
    desc: "Authors should provide information on how the underlying data supporting the manuscript can be accessed.",
    icon: Users,
    img: "/Datafabrication.jpg",
  },
  {
    title: "Supplementary Materials",
    desc: "Additional datasets, multimedia, or appendices can be submitted as supplementary files.",
    icon: FileText,
    img: "/supplementarymaterial.jpg",
  },
];

export default function SubmitManuscript() {
  const [images] = useState<string[]>(sections.map((s) => s.img));

  return (
    <>
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${images[0]})`,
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
          Submit Your Manuscript 📝
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Follow our structured submission process to ensure your research meets
          our journal’s high standards.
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
                    src={images[i]}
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
                  {sec.link && (
                    <a
                      href={sec.link}
                      target="_blank"
                      className="mt-3 inline-block text-[#373757] font-semibold underline"
                    >
                      Download PDF
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
      <section className="py-16 px-6 md:px-20 bg-[#373757] text-white text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Ready to Submit?
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6">
          Ensure your manuscript meets all requirements before submission.
          Contact our editorial team for guidance or questions.
        </p>
        <a
          href="/submit"
          className="inline-block px-6 py-3 bg-white text-[#373757] font-semibold rounded-full shadow hover:bg-gray-100"
        >
          Start Submission
        </a>
      </section>
    </>
  );
} */

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  FileText,
  FileCheck,
  Users,
  Clipboard,
  Download,
} from "lucide-react";

// Sections data
const sections = [
  {
    title: "Welcome Message",
    desc: "Welcome to our manuscript submission portal. We encourage high-quality research contributions and are committed to guiding authors through a smooth submission process.",
    icon: BookOpen,
    img: "/welcome.jpg",
  },
  {
    title: "Submission Guidelines",
    desc: "Authors must follow detailed formatting and style instructions. This includes word count, reference format, figure/table requirements, and manuscript structure.",
    icon: Clipboard,
    img: "/authorshipdispute.jpg",
  },
  {
    title: "Manuscript Types",
    desc: "We accept research articles, review articles, short communications, and case studies. Authors should select the type that best fits their research content.",
    icon: FileText,
    img: "/types.png",
  },
  {
    title: "Ethical & Legal Requirements",
    desc: "Submissions must be plagiarism-free, uphold authorship integrity, respect participant consent, and comply with applicable legal and ethical standards.",
    icon: FileCheck,
    img: "/userright.png",
  },
  {
    title: "Peer Review Process",
    desc: "All manuscripts undergo rigorous peer review to ensure scientific quality. Reviewers provide constructive feedback for improvement before publication.",
    icon: Users,
    img: "/reviwer.png",
  },
  {
    title: "Submission Process",
    desc: "Upload your manuscript files via our online submission portal, complete the required author information, and confirm your submission.",
    icon: FileText,
    img: "/sharinganddisclosure.webp",
  },
  {
    title: "Author Guidelines (PDF)",
    desc: "Download our detailed author guidelines in PDF format to ensure compliance with journal requirements, formatting, and ethical standards.",
    icon: Download,
    img: "/editorial.jpg",
    link: "/customerfeedback.jpg",
  },
  {
    title: "Formatting Requirements",
    desc: "Ensure your manuscript follows the journal’s formatting standards including headings, subheadings, references, figures, and tables.",
    icon: FileText,
    img: "/formatingrequirement.png",
  },
  {
    title: "Cover Letter Guidelines",
    desc: "Authors may submit a cover letter summarizing the manuscript’s significance and relevance to the journal.",
    icon: Clipboard,
    img: "/customersupport.jpg",
  },
  {
    title: "Conflict of Interest",
    desc: "All potential conflicts of interest must be disclosed to maintain transparency and integrity in publishing.",
    icon: FileCheck,
    img: "/conflictinterest.jpg",
  },
  {
    title: "Copyright & Licensing",
    desc: "Authors retain copyright while granting the journal rights for publication. Licensing terms are clearly defined.",
    icon: BookOpen,
    img: "/copyrightlicensing.jpg",
  },
  {
    title: "Data Availability Statement",
    desc: "Authors should provide information on how the underlying data supporting the manuscript can be accessed.",
    icon: Users,
    img: "/Datafabrication.jpg",
  },
  {
    title: "Supplementary Materials",
    desc: "Additional datasets, multimedia, or appendices can be submitted as supplementary files.",
    icon: FileText,
    img: "/supplementarymaterial.jpg",
  },
];

export default function SubmitManuscript() {
  const [images] = useState<string[]>(sections.map((s) => s.img));
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    manuscript: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Form data for backend
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("title", formData.title);
    if (formData.manuscript) data.append("manuscript", formData.manuscript);

    // Replace with API call (e.g., fetch("/api/submit", { method: "POST", body: data }))
    console.log("Submitting manuscript:", formData);

    alert("✅ Manuscript submitted successfully! (Demo — connect backend to save)");
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${images[0]})`,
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
          Submit Your Manuscript 📝
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Follow our structured submission process to ensure your research meets
          our journal’s high standards.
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
                    src={images[i]}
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
                  {sec.link && (
                    <a
                      href={sec.link}
                      target="_blank"
                      className="mt-3 inline-block text-[#373757] font-semibold underline"
                    >
                      Download PDF
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Submission Form */}
      <section className="py-16 px-6 md:px-20 bg-white text-[#373757]">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-6 text-center"
        >
          Manuscript Submission Form
        </motion.h2>
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-lg border"
        >
          <div className="mb-4">
            <label className="block font-semibold mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-2">Manuscript Title</label>
            <input
              type="text"
              name="title"
              required
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              placeholder="Enter manuscript title"
            />
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Upload Manuscript (PDF/DOCX)</label>
            <input
              type="file"
              name="manuscript"
              required
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#373757] text-white py-3 rounded-lg font-semibold hover:bg-[#2b2b47] transition"
          >
            Submit Manuscript
          </button>
        </form>
      </section>
    </>
  );
}

