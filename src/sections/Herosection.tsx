// src/sections/HeroSection.tsx
import HeroCarousel from "@/components/ui/HeroCarousel";

const HeroSection = () => {
  const educationSlides = [
    {
      img: "/fallback-research.jpg",
      title: "Advancing Global Research",
      desc: "Publish your research with us and gain international recognition across diverse academic disciplines.",
      btnText: "Submit Paper",
      query: "education research university academic journals",
    },
    {
      img: "/fallback-openaccess.jpg",
      title: "Open Access Knowledge",
      desc: "We provide free, unrestricted access to research articles, bridging the gap between innovation and society.",
      btnText: "Explore Journals",
      query: "open access research journals library",
    },
    {
      img: "/fallback-authors.jpg",
      title: "For Authors & Scholars",
      desc: "Empowering authors with transparent guidelines, ethical publishing, and rigorous peer review.",
      btnText: "Author Guidelines",
      query: "academic writing publishing research paper",
    },
    {
      img: "/fallback-innovation.jpg",
      title: "Innovation Meets Education",
      desc: "Discover cutting-edge research that transforms education, technology, and global learning.",
      btnText: "Read Publications",
      query: "education innovation learning research students",
    },
    {
      img: "/fallback-global.jpg",
      title: "Global Academic Platform",
      desc: "Join a trusted community of educators, researchers, and learners from across the world.",
      btnText: "Join Us",
      query: "global education conference university research",
    },
  ];

  return <HeroCarousel slidesData={educationSlides} />;
};

export default HeroSection;