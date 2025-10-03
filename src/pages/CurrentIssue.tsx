/*import { motion } from "framer-motion";
import { Star, AlertCircle, Package, Users } from "lucide-react";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component

// Issues with local images
const issues = [
  {
    title: "Purchase & Payment Issues",
    desc: "Problems related to purchasing subscriptions, ordering journals, or payment failures.",
    image: "/p1.jpg",
    icon: Package,
  },
  {
    title: "Order & Delivery Delays",
    desc: "Delays in receiving journals, subscriptions, or physical copies of publications.",
    image: "/order.png",
    icon: Package,
  },
  {
    title: "Customer Support Issues",
    desc: "Difficulty in reaching support or getting timely resolutions for queries.",
    image: "/customersupport.jpg",
    icon: Users,
  },
  {
    title: "Pre & Post Publication Updates",
    desc: "Issues regarding updates, corrections, or revisions before and after publication.",
    image: "/p2.jpg",
    icon: AlertCircle,
  },
];

// Hero image from public folder
const heroImage = "/issues.jpg";

export default function CurrentIssue() {
  return (
    <>
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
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
          Current Issues & Challenges ⚠️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Understanding and addressing common challenges in purchasing, delivery, customer support, and publication updates to improve service experience.
        </motion.p>
      </section>
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
          Key Service Challenges
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {issues.map((issue, i) => {
            const Icon = issue.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
              >
                <div className="relative h-64 w-full">
                  <img
                    src={issue.image}
                    alt={issue.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-8 flex flex-col">
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8" style={{ color: "#373757" }} />
                    <h3 className="text-xl font-semibold" style={{ color: "#373757" }}>
                      {issue.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-gray-700">{issue.desc}</p>
                  <div className="mt-5 flex gap-4 flex-wrap">
                    <Button
                      variant="default"
                      className="px-5 py-2 rounded-full text-white"
                      style={{ backgroundColor: "#373757" }}
                      onClick={() => alert(`Redirect to purchase for: ${issue.title}`)}
                    >
                      Buy Now
                    </Button>
                    <Button
                      variant="outline"
                      className="px-5 py-2 rounded-full text-white"
                      style={{
                        borderColor: "#373757",
                        backgroundColor: "transparent",
                        color: "#373757",
                      }}
                      onClick={() => alert(`Contact support for: ${issue.title}`)}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#373757", e.currentTarget.style.color = "#ffffff")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent", e.currentTarget.style.color = "#373757")}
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
      <section
        className="py-24 px-6 md:px-20 text-white text-center"
        style={{ backgroundColor: "#373757" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          How We Address These Issues
        </h2>
        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Package className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Order & Delivery</p>
            <span>Ensuring timely delivery and tracking of all orders</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <Users className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Customer Support</p>
            <span>24/7 support to resolve queries and complaints effectively</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
          >
            <AlertCircle className="w-12 h-12 text-white" />
            <p className="mt-4 font-semibold text-lg">Pre & Post Updates</p>
            <span>Monitoring corrections, updates, and revisions to publications</span>
          </motion.div>
        </div>
      </section>
      <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">Feedback from Users</h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Mr. Rohan Patel", review: "The support team was very responsive in resolving my subscription issues. Appreciated the guidance!" },
            { name: "Ms. Priya Menon", review: "Delivery was slightly delayed but the team kept me updated. Overall a smooth experience." },
            { name: "Dr. Sameer Joshi", review: "Corrections and updates post-publication were handled efficiently. Very professional service!" },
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
} */

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, AlertCircle, Package, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Academic research articles
const articles = [
  {
    title: "The Role of AI in Modern Education",
    authors: "Dr. Abhishek Pandey, Prof. Meera Sharma",
    abstract:
      "This paper explores the impact of artificial intelligence in transforming the teaching-learning process and its future implications.",
    pdf: "/articles/ai-in-education.pdf",
  },
  {
    title: "Climate Change and Sustainable Development",
    authors: "Dr. Rajiv Gupta",
    abstract:
      "An analysis of global climate challenges and pathways towards sustainable solutions.",
    pdf: "/articles/climate-change.pdf",
  },
  {
    title: "Digital Transformation in Healthcare",
    authors: "Dr. Aarti Verma, Dr. Mohit Singh",
    abstract:
      "The study highlights the role of digital tools in healthcare accessibility and efficiency.",
    pdf: "/articles/healthcare-digital.pdf",
  },
];

// Service-related issues
const issues = [
  {
    title: "Purchase & Payment Issues",
    desc: "Problems related to purchasing subscriptions, ordering journals, or payment failures.",
    image: "/p1.jpg",
    icon: Package,
  },
  {
    title: "Order & Delivery Delays",
    desc: "Delays in receiving journals, subscriptions, or physical copies of publications.",
    image: "/order.png",
    icon: Package,
  },
  {
    title: "Customer Support Issues",
    desc: "Difficulty in reaching support or getting timely resolutions for queries.",
    image: "/customersupport.jpg",
    icon: Users,
  },
  {
    title: "Pre & Post Publication Updates",
    desc: "Issues regarding updates, corrections, or revisions before and after publication.",
    image: "/p2.jpg",
    icon: AlertCircle,
  },
];

// Hero banner image
const heroImage = "/issues.jpg";

export default function CurrentIssuePage() {
  const [activeTab, setActiveTab] = useState<"academic" | "service">("academic");

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] w-full flex flex-col justify-center items-center overflow-hidden"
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
          Current Issues & Challenges ⚠️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-lg md:text-2xl mt-4 text-center max-w-3xl text-white drop-shadow-lg"
        >
          Explore latest academic research or learn about service challenges and
          how we solve them.
        </motion.p>

        {/* Tabs */}
        <div className="mt-8 flex gap-4">
          <Button
            variant={activeTab === "academic" ? "default" : "outline"}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "academic"
                ? "bg-white text-[#373757]"
                : "bg-transparent text-white border-white"
            }`}
            onClick={() => setActiveTab("academic")}
          >
            Academic Issue
          </Button>
          <Button
            variant={activeTab === "service" ? "default" : "outline"}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "service"
                ? "bg-white text-[#373757]"
                : "bg-transparent text-white border-white"
            }`}
            onClick={() => setActiveTab("service")}
          >
            Service Challenges
          </Button>
        </div>
      </section>

      {/* Academic Research Articles Section */}
      {activeTab === "academic" && (
        <section className="max-w-5xl mx-auto py-20 px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
            Current Academic Issue
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Explore the latest research articles published in{" "}
            <span className="font-semibold">AD EDUXIAN Journal</span>. This
            issue reflects contemporary advancements and peer-reviewed studies
            across multiple disciplines.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, idx) => (
              <Card
                key={idx}
                className="shadow-lg hover:shadow-xl transition rounded-2xl"
              >
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {article.title}
                  </CardTitle>
                  <p className="text-sm text-gray-500">{article.authors}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{article.abstract}</p>
                  <a
                    href={article.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 font-medium hover:underline"
                  >
                    📄 Read Full Article (PDF)
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Service Challenges Section */}
      {activeTab === "service" && (
        <>
          <section className="py-24 px-6 md:px-20 bg-gray-50">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800 text-center">
              Key Service Challenges
            </h2>
            <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
              {issues.map((issue, i) => {
                const Icon = issue.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className="flex flex-col bg-white shadow-lg rounded-3xl overflow-hidden border border-gray-200"
                  >
                    <div className="relative h-64 w-full">
                      <img
                        src={issue.image}
                        alt={issue.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    </div>
                    <div className="p-8 flex flex-col">
                      <div className="flex items-center gap-3">
                        <Icon
                          className="w-8 h-8"
                          style={{ color: "#373757" }}
                        />
                        <h3
                          className="text-xl font-semibold"
                          style={{ color: "#373757" }}
                        >
                          {issue.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-gray-700">{issue.desc}</p>

                      {/* Action Buttons */}
                      <div className="mt-5 flex gap-4 flex-wrap">
                        <Button
                          variant="default"
                          className="px-5 py-2 rounded-full text-white"
                          style={{ backgroundColor: "#373757" }}
                          onClick={() =>
                            alert(`Redirect to purchase for: ${issue.title}`)
                          }
                        >
                          Buy Now
                        </Button>
                        <Button
                          variant="outline"
                          className="px-5 py-2 rounded-full text-white"
                          style={{
                            borderColor: "#373757",
                            backgroundColor: "transparent",
                            color: "#373757",
                          }}
                          onClick={() =>
                            alert(`Contact support for: ${issue.title}`)
                          }
                          onMouseEnter={(e) => (
                            (e.currentTarget.style.backgroundColor = "#373757"),
                            (e.currentTarget.style.color = "#ffffff")
                          )}
                          onMouseLeave={(e) => (
                            (e.currentTarget.style.backgroundColor =
                              "transparent"),
                            (e.currentTarget.style.color = "#373757")
                          )}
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

          {/* Solutions Section */}
          <section
            className="py-24 px-6 md:px-20 text-white text-center"
            style={{ backgroundColor: "#373757" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-16">
              How We Address These Issues
            </h2>
            <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
              >
                <Package className="w-12 h-12 text-white" />
                <p className="mt-4 font-semibold text-lg">Order & Delivery</p>
                <span>Ensuring timely delivery and tracking of all orders</span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
              >
                <Users className="w-12 h-12 text-white" />
                <p className="mt-4 font-semibold text-lg">Customer Support</p>
                <span>
                  24/7 support to resolve queries and complaints effectively
                </span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-8 rounded-2xl bg-white/20 backdrop-blur-sm"
              >
                <AlertCircle className="w-12 h-12 text-white" />
                <p className="mt-4 font-semibold text-lg">Pre & Post Updates</p>
                <span>
                  Monitoring corrections, updates, and revisions to publications
                </span>
              </motion.div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-gray-800">
              Feedback from Users
            </h2>
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Mr. Rohan Patel",
                  review:
                    "The support team was very responsive in resolving my subscription issues. Appreciated the guidance!",
                },
                {
                  name: "Ms. Priya Menon",
                  review:
                    "Delivery was slightly delayed but the team kept me updated. Overall a smooth experience.",
                },
                {
                  name: "Dr. Sameer Joshi",
                  review:
                    "Corrections and updates post-publication were handled efficiently. Very professional service!",
                },
              ].map((t, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="p-8 rounded-2xl shadow-lg bg-white border border-orange-100"
                >
                  <Star className="w-8 h-8 text-orange-600 mb-4 mx-auto" />
                  <p className="text-gray-700 italic">“{t.review}”</p>
                  <h3 className="mt-4 font-semibold text-gray-900">
                    {t.name}
                  </h3>
                </motion.div>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}


