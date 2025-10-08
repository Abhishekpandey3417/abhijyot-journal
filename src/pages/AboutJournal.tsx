import React, { useState } from "react";

interface Section {
  title: string;
  desc: string;
  img: string;
  extra?: string;
  buttons: string[];
  bgColor?: string;
  textColor?: string;
}

const sections: Section[] = [
  {
    title: "About Our Journal",
    desc: "ABHIJYOT INTERNATIONAL Publication is dedicated to publishing high-quality research across diverse academic disciplines. We aim to foster knowledge exchange globally and provide a platform for scholars to showcase their work.",
    img: "/i1.jpg",
    extra: "We believe in fostering a collaborative academic environment where scholars can share innovative ideas and gain international recognition.",
    buttons: ["View More", "Explore"],
    bgColor: "bg-white",
    textColor: "text-gray-800",
  },
  {
    title: "Our Mission",
    desc: "We empower researchers and academics with a platform ensuring rapid review, ethical publishing, and global exposure.",
    img: "/i2.jpg",
    extra: "Our mission is to accelerate the dissemination of high-quality research while maintaining integrity and transparency.",
    buttons: ["View More", "Rate Us"],
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
  },
  {
    title: "Why Choose Our Journal",
    desc: "Open-access model ensures your research reaches a wide audience. Our editorial board maintains high academic standards.",
    img: "/i3.jpg",
    extra: "Publishing with us ensures your work is accessible globally, contributing to scholarly discussions.",
    buttons: ["View More", "Comment"],
    bgColor: "bg-white",
    textColor: "text-gray-800",
  },
  {
    title: "What We Publish",
    desc: "We accept articles in humanities, science, and technology, focusing on innovation and impactful research.",
    img: "/i4.jpg",
    extra: "Our journal covers original research, reviews, case studies, and commentary.",
    buttons: ["Explore", "Comment"],
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
  },
  {
    title: "Editorial Board",
    desc: "Globally recognized scholars ensure quality and credibility of every publication.",
    img: "/i5.jpg",
    extra: "Each submission undergoes a rigorous review process to maintain the highest standards.",
    buttons: ["View More", "Rate Us", "Explore"],
    bgColor: "bg-white",
    textColor: "text-gray-800",
  },
  {
    title: "Review Process",
    desc: "We follow a rigorous peer-review process to maintain the highest academic integrity.",
    img: "/i6.jpeg",
    extra: "Double-blind review ensures objectivity and fairness.",
    buttons: ["View More", "Comment"],
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
  },
  {
    title: "Journal Statistics",
    desc: "12 issues per year with a growing international readership and high citation index.",
    img: "/i7.jpg",
    extra: "Thousands of downloads per month with citations across multiple disciplines.",
    buttons: ["Rate Us", "Explore"],
    bgColor: "bg-white",
    textColor: "text-gray-800",
  },
  {
    title: "Our Team",
    desc: "Dedicated editors, reviewers, and support staff ensure academic excellence.",
    img: "/i8.jpg",
    extra: "Collaboration and mentorship provide a seamless publishing experience.",
    buttons: ["View More", "Comment", "Explore"],
    bgColor: "bg-gray-50",
    textColor: "text-gray-900",
  },
  {
    title: "Our Supporters",
    desc: "Collaborating universities, research institutes, and organizations support our mission.",
    img: "/i9.jpg",
    extra: "Partnerships maintain open-access policies and foster global academic collaborations.",
    buttons: ["Explore", "Rate Us", "Comment"],
    bgColor: "bg-white",
    textColor: "text-gray-800",
  },
];


export default function AboutJournal() {
  const [showMore, setShowMore] = useState<boolean[]>(Array(sections.length).fill(false));

  const toggleShowMore = (index: number) => {
    setShowMore((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  return (
    <div>
      {sections.map((section, index) => {
        const isEven = index % 2 === 0;
        const imgColSpan = isEven ? 7 : 5;
        const textColSpan = 12 - imgColSpan;
        const imgHeight = index % 3 === 0 ? "h-96" : index % 3 === 1 ? "h-80" : "h-72";

        return (
          <div
            key={index}
            className={`${section.bgColor} py-12 px-6`}
          >
            <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center`}>
              <div
                className={`relative overflow-hidden rounded-xl shadow-2xl md:col-span-${imgColSpan} ${imgHeight} ${!isEven ? "md:order-2" : ""
                  }`}
              >
                <img
                  src={section.img}
                  alt={section.title}
                  className="w-full h-full object-cover brightness-75 rounded-xl"
                />
              </div>

              <div
                className={`flex flex-col justify-center md:col-span-${textColSpan} ${!isEven ? "md:order-1" : ""
                  } ${section.textColor}`}
              >
                <h2 className="text-2xl font-bold text-[#373757]">{section.title}</h2>
                <p className="mt-2">{section.desc}</p>
                {section.extra && showMore[index] && <p className="mt-2">{section.extra}</p>}

                <div className="mt-4 flex flex-wrap gap-3">
                  {section.buttons.map((btn) => {
                    const isViewMore = btn === "View More";
                    return (
                      <button
                        key={btn}
                        onClick={() => isViewMore && toggleShowMore(index)}
                        className={`px-4 py-1 rounded ${btn === "View More" || btn === "Rate Us"
                          ? "bg-[#373757] text-white hover:bg-[#4a4a6a] transition"
                          : "bg-gray-100 text-[#373757] hover:bg-gray-200 transition"
                          }`}
                      >
                        {btn === "View More" && showMore[index] ? "View Less" : btn}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
