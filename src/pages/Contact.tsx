import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Carousel component
const ImageCarousel = ({ images }: { images: string[] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 relative rounded-2xl overflow-hidden shadow-lg h-80 sm:h-96">
      {images.map((url, index) => (
        <img
          key={index}
          src={url}
          alt="Academic research"
          className={`absolute top-0 left-0 w-full h-full object-cover rounded-2xl transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          "https://api.unsplash.com/search/photos?query=research,books,education&per_page=6&client_id=YOUR_UNSPLASH_ACCESS_KEY"
        );
        const data = await res.json();
        const urls = data.results.map((img: any) => img.urls.regular);
        setImages(urls);
      } catch (err) {
        console.error("Error fetching Unsplash images:", err);
      }
    };
    fetchImages();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(
      "Thank you for contacting AD EDUXIAN PUBLICATION! We'll get back to you soon."
    );
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="relative text-center py-24 bg-gradient-to-r from-[#4a4a6a] to-[#373757] text-white">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-medium mb-4"
        >
          Contact ABHIJYOT INTERNATIONAL JOURNAL
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl max-w-2xl mx-auto"
        >
          We’re here to assist you with any publication inquiries, manuscript
          submissions, or research collaborations. Fill out the form below or
          reach us directly through our contact details.
        </motion.p>
      </section>

      {/* Unsplash Image Carousel */}
      {images.length > 0 && <ImageCarousel images={images} />}

      {/* Contact Form Section */}
      <section className="max-w-4xl mx-auto py-20 px-6">
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <h2 className="text-3xl font-semibold text-[#373757] mb-6">
            Get in Touch
          </h2>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <Input
              type="text"
              placeholder="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-gray-50"
            />
            <Input
              type="email"
              placeholder="Your Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-gray-50"
            />
            <Input
              type="text"
              placeholder="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="bg-gray-50"
            />
            <Textarea
              placeholder="Your Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="bg-gray-50 h-36"
            />
            <Button
              type="submit"
              className="bg-[#373757] text-white hover:bg-[#2c2c50]"
            >
              Send Message
            </Button>
          </form>
        </div>
      </section>

      {/* Contact Info */}
      <section className="max-w-4xl mx-auto py-12 px-6">
        <h3 className="text-2xl font-semibold text-[#373757] mb-6 text-center">
          Our Contact Information
        </h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h4 className="font-semibold mb-2">📍 Address</h4>
            <p>456 Academic Avenue, Delhi, India</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">📞 Phone</h4>
            <p>+91 98765 43210</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">✉️ Email</h4>
            <p>info@abhijyot-international.com</p>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="max-w-7xl mx-auto py-12 px-6">
        <h3 className="text-2xl font-semibold text-[#373757] mb-6 text-center">
          Find Us Here
        </h3>
        <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="ABHIJYOT INTERNATIONAL PUBLICATION Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.8397112146!2d77.0688985!3d28.5278946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1f02cfd44bb%3A0x5e6f17372f1b4f0!2sDelhi%2C%20India!5e0!3m2!1sen!2sin!4v1695299999999!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="rounded-2xl"
          ></iframe>
        </div>
      </section>

      {/* Call-to-action Section */}
      <section className="py-16 px-6 bg-[#373757] text-white text-center rounded-t-3xl">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Submit Your Research
        </h2>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          Share your research with AD EDUXIAN PUBLICATION and reach a global
          academic audience.
        </p>
        <Button className="bg-white text-[#373757] hover:bg-gray-100 px-8 py-3">
          Submit Paper
        </Button>
      </section>

      {/* Thank You Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#4a4a6a] to-[#2c2c50] text-white text-center rounded-t-3xl">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          🙏 Thanks for Visiting Us!
        </h2>
        <p className="max-w-2xl mx-auto text-lg">
          We appreciate your interest in AD EDUXIAN PUBLICATION. Your academic
          success and satisfaction are our top priorities.
        </p>
      </section>
    </div>
  );
}
