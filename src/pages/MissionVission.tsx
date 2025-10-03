import React, { useEffect, useState } from "react";

interface Section {
  title: string;
  desc: string;
  query: string; // for Unsplash
  extra?: string;
  buttons: string[];
  img: string;
}

const sections: Section[] = [
  {
    title: "Our Mission",
    desc: "We empower researchers, educators, and innovators worldwide with a platform that ensures rapid, ethical, and high-quality academic publishing.",
    query: "mission,academic",
    extra: "Our mission is to accelerate knowledge dissemination while maintaining transparency, fairness, and integrity. We strive to create a collaborative environment for researchers to share innovative ideas and impactful research.",
    buttons: ["View More", "Explore", "Rate Us"],
    img: "",
  },
  {
    title: "Our Vision",
    desc: "To become a globally recognized academic platform that fosters knowledge exchange, innovation, and lifelong learning.",
    query: "vision,education",
    extra: "We envision a world where research reaches every corner of the globe, enabling scholars to collaborate across disciplines and contribute to a brighter, informed future.",
    buttons: ["View More", "Comment", "Explore"],
    img: "",
  },
  {
    title: "Core Values",
    desc: "Integrity, collaboration, innovation, and inclusivity guide all our activities.",
    query: "values,teamwork",
    extra: "We uphold the highest ethical standards in publishing, encourage collaborative research, embrace innovative ideas, and foster a diverse and inclusive academic community.",
    buttons: ["View More", "Rate Us", "Explore"],
    img: "",
  },
  {
    title: "Our Goals",
    desc: "To ensure accessible, high-quality research reaches a wide international audience.",
    query: "goals,success",
    extra: "We aim to continually improve our platform, provide support to researchers, and enhance the visibility and impact of academic work worldwide.",
    buttons: ["View More", "Comment", "Explore"],
    img: "",
  },
  {
    title: "Our Philosophy",
    desc: "Education and research should empower humanity, drive innovation, and foster global collaboration.",
    query: "philosophy,learning",
    extra: "Our philosophy emphasizes openness, creativity, and ethical academic conduct to cultivate a community of lifelong learners and knowledge sharers.",
    buttons: ["View More", "Explore", "Rate Us"],
    img: "",
  },
  {
    title: "Achievements",
    desc: "We have published numerous high-impact articles and collaborated with leading universities globally.",
    query: "achievement,success",
    extra: "Our achievements include international conferences, workshops, and research collaborations that have advanced knowledge in multiple disciplines.",
    buttons: ["View More", "Comment", "Explore"],
    img: "",
  },
  {
    title: "Future Plans",
    desc: "Expanding outreach and adopting innovative technologies to enhance the research publication experience.",
    query: "future,innovation",
    extra: "We plan to implement AI-assisted reviews, open-access repositories, and virtual collaboration tools for researchers worldwide.",
    buttons: ["View More", "Rate Us", "Explore"],
    img: "",
  },
];

const UNSPLASH_ACCESS_KEY = "Fj0hHt81Il_A67rNH_L8co2Xz4gC0_XWdY3ebETPQqg";

export default function MissionAndVision() {
  const [images, setImages] = useState<string[]>([]);
  const [showMore, setShowMore] = useState<boolean[]>(
    Array(sections.length).fill(false)
  );

  useEffect(() => {
    const fetchImages = async () => {
      const loadedImages: string[] = [];
      for (const section of sections) {
        try {
          const res = await fetch(
            `https://api.unsplash.com/photos/random?query=${encodeURIComponent(
              section.query
            )}&client_id=${UNSPLASH_ACCESS_KEY}&orientation=landscape`
          );
          const data = await res.json();
          loadedImages.push(data.urls?.regular || "/fallback-research.jpg");
        } catch (err) {
          console.error("Unsplash fetch error:", err);
          loadedImages.push("/fallback-research.jpg");
        }
      }
      setImages(loadedImages);
    };

    fetchImages();
  }, []);

  const toggleShowMore = (index: number) => {
    setShowMore((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  return (
    <div className="bg-white py-12 px-6 space-y-20">
      <h1 className="text-4xl font-bold text-center text-[#373757] mb-12">
        Mission & Vision
      </h1>

      {sections.map((section, index) => {
        const isEven = index % 2 === 0;
        const imgColSpan = isEven ? 7 : 5;
        const textColSpan = 12 - imgColSpan;
        const imgHeight =
          index % 3 === 0 ? "h-96" : index % 3 === 1 ? "h-80" : "h-72";

        return (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div
              className={`relative overflow-hidden rounded-xl shadow-2xl md:col-span-${imgColSpan} ${imgHeight} ${
                !isEven ? "md:order-2" : ""
              }`}
            >
              <img
                src={images[index] || "/fallback-research.jpg"}
                alt={section.title}
                className="w-full h-full object-cover brightness-75 rounded-xl"
              />
            </div>

            <div
              className={`flex flex-col justify-center md:col-span-${textColSpan} ${
                !isEven ? "md:order-1" : ""
              }`}
            >
              <h2 className="text-2xl font-bold text-[#373757]">
                {section.title}
              </h2>
              <p className="mt-2 text-gray-800">{section.desc}</p>

              {section.extra && showMore[index] && (
                <p className="mt-2 text-gray-700">{section.extra}</p>
              )}

              <div className="mt-4 flex flex-wrap gap-3">
                {section.buttons.map((btn) => {
                  const isViewMore = btn === "View More";
                  return (
                    <button
                      key={btn}
                      onClick={() => isViewMore && toggleShowMore(index)}
                      className={`px-4 py-1 rounded ${
                        btn === "View More" || btn === "Rate Us"
                          ? "bg-[#373757] text-white hover:bg-[#2c2c50] transition"
                          : "bg-gray-100 text-[#373757] hover:bg-gray-200 transition"
                      }`}
                    >
                      {isViewMore && showMore[index] ? "View Less" : btn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
