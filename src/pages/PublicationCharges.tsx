import { motion } from "framer-motion";
import {
  CreditCard,
  FileText,
  DollarSign,
  Palette,
  Mail,
  Table,
  HelpCircle,
  RefreshCw,
  Tag,
} from "lucide-react";

const sections = [
  {
    title: "Payment Process",
    desc: "Our secure and transparent payment process ensures smooth handling of publication charges. Authors will receive a detailed invoice and can pay via multiple payment methods.",
    image: "/paymentprocess.png",
    icon: CreditCard,
  },
  {
    title: "Publication Fees",
    desc: "Standard publication fees vary by format. Articles and manuscripts are charged based on word count and type of submission.",
    image: "/publicationfee.png",
    icon: FileText,
  },
  {
    title: "Associated Fees",
    desc: "Additional costs may apply for expedited review, open access options, and supplementary material handling.",
    image: "/Associatedfee.jpg",
    icon: DollarSign,
  },
  {
    title: "Color Services",
    desc: "Color figures and high-resolution graphics are available at an additional fee to enhance the visual quality of your work.",
    image: "/colorservices.webp",
    icon: Palette,
  },
  {
    title: "Contact Information",
    desc: "For fee-related inquiries and payment assistance, our support team is available via email and phone.",
    image: "/customerfeedback.jpg",
    icon: Mail,
  },
  {
    title: "Pricing Table",
    desc: "Here’s a breakdown of the publication charges by submission type.",
    image: "/customersupport.jpg",
    icon: Table,
  },
  {
    title: "Waivers & Discounts",
    desc: "We provide partial waivers and discounts for students, researchers from developing countries, and those facing financial constraints.",
    image: "/waiverdiscount.webp",
    icon: Tag,
  },
  {
    title: "Refund & Cancellation Policy",
    desc: "Refunds may be provided in cases of duplicate payments or withdrawal before review begins. No refunds are issued after peer review initiation.",
    image: "/purchase.jpg",
    icon: RefreshCw,
  },
  {
    title: "Frequently Asked Questions",
    desc: "Get answers to the most common queries regarding publication charges and services.",
    image: "/authorshipdispute.jpg",
    icon: HelpCircle,
  },
];

export default function PublicationCharges() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${sections[0].image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white text-center drop-shadow-2xl"
        >
          Publication Charges 💳
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl mt-4 text-white text-center max-w-3xl drop-shadow-lg"
        >
          Transparent and fair pricing to support open and credible scholarly
          publishing.
        </motion.p>
      </section>

      {/* General Sections */}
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
                    src={sec.image}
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

                  {/* Special Rendering for Some Sections */}
                  {sec.title === "Pricing Table" && (
                    <div className="mt-6">
                      <table className="w-full text-left border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-[#373757] text-white">
                          <tr>
                            <th className="px-4 py-2">Submission Type</th>
                            <th className="px-4 py-2">Fee (USD)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t">
                            <td className="px-4 py-2">Research Article</td>
                            <td className="px-4 py-2">$200</td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-4 py-2">Manuscript</td>
                            <td className="px-4 py-2">$250</td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-4 py-2">Review Paper</td>
                            <td className="px-4 py-2">$300</td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-4 py-2">Case Report</td>
                            <td className="px-4 py-2">$150</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.title === "Frequently Asked Questions" && (
                    <div className="mt-6 space-y-4">
                      <details className="bg-gray-100 p-3 rounded">
                        <summary className="cursor-pointer font-medium">
                          Do I need to pay before acceptance?
                        </summary>
                        <p className="mt-2 text-sm text-gray-600">
                          No, payment is required only after the manuscript is
                          accepted for publication.
                        </p>
                      </details>
                      <details className="bg-gray-100 p-3 rounded">
                        <summary className="cursor-pointer font-medium">
                          Are there discounts for students?
                        </summary>
                        <p className="mt-2 text-sm text-gray-600">
                          Yes, we offer discounts and fee waivers for students
                          and early-career researchers.
                        </p>
                      </details>
                      <details className="bg-gray-100 p-3 rounded">
                        <summary className="cursor-pointer font-medium">
                          What happens if I withdraw my paper?
                        </summary>
                        <p className="mt-2 text-sm text-gray-600">
                          Refunds may be provided if withdrawal happens before
                          peer review begins. Otherwise, no refund is possible.
                        </p>
                      </details>
                    </div>
                  )}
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
          Need Assistance?
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6">
          Our editorial and finance team is here to guide you through the
          payment process and resolve any questions about publication charges.
        </p>
        <a
          href="mailto:editorial@journal.org"
          className="inline-block px-6 py-3 bg-white text-[#373757] font-semibold rounded-full shadow hover:bg-gray-100"
        >
          Contact Us
        </a>
      </section>
    </>
  );
}
