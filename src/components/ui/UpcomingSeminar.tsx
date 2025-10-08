import { motion } from "framer-motion";
import { Calendar, MapPin, Link as LinkIcon } from "lucide-react";

const events = [
    {
        title: "International Conference on Artificial Intelligence",
        date: "February 12–14, 2025",
        location: "New Delhi, India",
        desc: "A global platform bringing together researchers, scholars, and industry leaders to discuss advancements in AI, machine learning, and data science.",
        link: "#",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    },
    {
        title: "National Seminar on Climate Change & Sustainability",
        date: "March 20, 2025",
        location: "Bangalore, India",
        desc: "Focused on the environmental challenges and solutions for a sustainable future, featuring keynote talks and interactive workshops.",
        link: "#",
        img: "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=800&q=80",
    },
    {
        title: "Workshop on Research Methodology",
        date: "April 15–16, 2025",
        location: "Mumbai, India",
        desc: "A hands-on workshop for students and scholars to learn qualitative and quantitative research techniques.",
        link: "#",
        img: "/scientificallyvalid.jpg",
    },
    {
        title: "Global Healthcare & Medical Summit",
        date: "May 10–12, 2025",
        location: "Hyderabad, India",
        desc: "Uniting medical professionals, researchers, and innovators to discuss breakthroughs in healthcare and biotechnology.",
        link: "#",
        img: "/scopeofpolicy.jpg",
    },
    {
        title: "International Tech Expo 2026",
        date: "June 5–7, 2025",
        location: "Chennai, India",
        desc: "A large-scale expo showcasing the latest technologies in software, robotics, space, and innovation from around the globe.",
        link: "#",
        img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    },
    {
        title: "Education & Learning Symposium",
        date: "July, 2025",
        location: "Kolkata, India",
        desc: "Exploring modern teaching methods, e-learning platforms, and the future of education in the digital era.",
        link: "#",
        img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80",
    },
];

export default function UpcomingEvents() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative h-[50vh] w-full flex flex-col justify-center items-center overflow-hidden bg-[#373757]">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-4xl md:text-6xl font-bold text-white text-center drop-shadow-2xl"
                >
                    Upcoming Seminars & Conferences 🎤
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                    className="text-lg md:text-2xl mt-4 text-gray-200 text-center max-w-3xl"
                >
                    Stay updated with the latest academic and professional events.
                </motion.p>
            </section>

            {/* Timeline Section */}
            <section className="relative py-20 px-6 md:px-20 bg-gray-50">
                {/* Center timeline line */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>

                <div className="flex flex-col gap-20 relative">
                    {events.map((event, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Timeline Marker */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-[#373757] border-4 border-white shadow-lg z-10"></div>

                            {/* Image Section */}
                            <div className="w-full md:w-1/2 p-4">
                                <img
                                    src={event.img}
                                    alt={event.title}
                                    className="rounded-xl shadow-lg w-full h-64 object-cover"
                                />
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/2 p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
                                <h3 className="text-2xl font-semibold text-[#373757] mb-3">
                                    {event.title}
                                </h3>
                                <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                                    <Calendar className="w-4 h-4" /> {event.date}
                                </div>
                                <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                                    <MapPin className="w-4 h-4" /> {event.location}
                                </div>
                                <p className="text-gray-700 mb-4">{event.desc}</p>
                                <a
                                    href={event.link}
                                    target="_blank"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#373757] text-white rounded-full text-sm font-semibold hover:bg-[#2b2b47] transition"
                                >
                                    <LinkIcon className="w-4 h-4" /> Register Now
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </>
    );
}
