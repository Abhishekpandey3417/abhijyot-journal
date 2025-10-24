import React from "react";

interface Feature {
  title: string;
  desc: string;
  image: string;
}

const features: Feature[] = [
  {
    title: "Rapid Review",
    desc: "Get your research reviewed and feedback provided within 48 hours.",
    image: "/i14.jpg",
  },
  {
    title: "Global Exposure",
    desc: "Your paper will reach an international academic audience.",
    image: "/i15.jpg",
  },
  {
    title: "Open Access",
    desc: "All publications are freely accessible to researchers worldwide.",
    image: "/i16.webp",
  },
  {
    title: "Ethical Publishing",
    desc: "We follow strict guidelines ensuring transparency and credibility.",
    image: "/i17.webp",
  },
  {
    title: "Innovative Research",
    desc: "Showcase cutting-edge discoveries in your field.",
    image: "/i18.jpg",
  },
  {
    title: "Networking",
    desc: "Connect with peers and experts across the globe.",
    image: "/i19.webp",
  },
];

const additionalContents = [
  {
    title: "Upcoming Conferences",
    desc: "Stay updated with international academic events.",
    image: "/i9.jpg",
  },
  {
    title: "Top Publications",
    desc: "Browse through our most cited and influential papers.",
    image: "/i4.jpg",
  },
  {
    title: "Workshops & Webinars",
    desc: "Participate in live interactive sessions hosted by experts.",
    image: "/i8.jpg",
  },
];

export default function CallForPapers() {
  return (
    <section className="bg-[#373757] text-white py-12 px-6 relative overflow-hidden">
      {/* 🔹 Floating Text (Single-Line Classic Marquee) */}
      <div className="absolute top-4 left-0 w-full overflow-hidden">
        <div className="animate-marquee text-lg font-semibold text-yellow-300 whitespace-nowrap">
          Call for Paper - Volume-2, Issue-3, October–December 2025 |{" "}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            To Submit Your Paper Online Click Here
          </a>
        </div>

        <style>{`
    @keyframes marquee {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }

    .animate-marquee {
      display: inline-block;
      animation: marquee 20s linear infinite;
      will-change: transform;
      transform: translateZ(0);
    }

    /* Optional: Pause on hover */
    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>
      </div>

      {/* Heading Section */}
      <div className="text-center mb-12 mt-10">
        <h3 className="text-4xl font-bold mb-4">📢 Call for Papers</h3>
        <p className="max-w-3xl mx-auto mb-6 text-lg">
          Volume 01, Issue 2 November 2025 | Frequency: 12 Issues per year <br />
          Paper Submission: Throughout the Month | Acceptance Notification: Within 2 days
        </p>
        <a
          href="#"
          className="inline-block bg-white text-[#373757] font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100"
        >
          Submit Now
        </a>
      </div>

      {/* Asymmetric Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Large Hero Image */}
        <div className="md:col-span-7 relative rounded-xl overflow-hidden shadow-2xl h-96">
          <img
            src="/i19.webp"
            alt="Research"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-[#373757]/80 to-transparent">
            <h4 className="text-2xl font-bold">Join Our Global Research Community</h4>
            <p className="mt-2 text-white/90">
              Submit your research and gain international recognition.
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="md:col-span-5 grid grid-rows-3 gap-6">
          {features.slice(0, 3).map((feature, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-lg h-60 flex items-end p-4 bg-[#373757]/80"
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover brightness-75 rounded-xl"
              />
              <div className="relative z-10">
                <h5 className="text-xl font-bold">{feature.title}</h5>
                <p className="text-white/90 mt-1">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Content Below Hero */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {additionalContents.map((content, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-lg h-64 flex items-end p-4 bg-[#373757]/80"
            >
              <img
                src={content.image}
                alt={content.title}
                className="absolute inset-0 w-full h-full object-cover brightness-75 rounded-xl"
              />
              <div className="relative z-10">
                <h5 className="text-xl font-bold">{content.title}</h5>
                <p className="text-white/90 mt-1">{content.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
