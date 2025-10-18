import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Linkedin, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay, duration: 0.7 } },
  });

  return (
    <>
      <motion.footer
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-[#373757] text-white pt-14 pb-8 mt-16 overflow-hidden relative"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand Section */}
          <motion.div variants={fadeUp(0)}>
            <h2 className="text-2xl font-bold text-white mb-4">
              ABHIJYOT INTERNATIONAL JOURNAL
            </h2>
            <p className="text-sm leading-relaxed">
              Empowering research, publications, and global academic collaborations
              with trust and excellence.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp(0.2)}>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-[#4a4a6a]">Home</a></li>
              <li><a href="/about" className="hover:text-[#4a4a6a]">About Us</a></li>
              <li><a href="/publications" className="hover:text-[#4a4a6a]">Publications</a></li>
              <li><a href="/contact" className="hover:text-[#4a4a6a]">Contact</a></li>
            </ul>
          </motion.div>

          {/* Customer Care */}
          <motion.div variants={fadeUp(0.4)}>
            <h3 className="text-lg font-semibold text-white mb-3">Customer Care</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/faq" className="hover:text-[#4a4a6a]">FAQs</a></li>
              <li><a href="/submission" className="hover:text-[#4a4a6a]">Submission Guidelines</a></li>
              <li><a href="/privacy" className="hover:text-[#4a4a6a]">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-[#4a4a6a]">Terms & Conditions</a></li>
            </ul>
          </motion.div>

          {/* Follow Us */}
          <motion.div variants={fadeUp(0.6)}>
            <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  href="#"
                  className="hover:text-[#4a4a6a]"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">We Accept</h3>
            <div className="flex space-x-3 flex-wrap">
              {[
                "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
                "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
              ].map((src, i) => (
                <motion.img
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  src={src}
                  alt="Payment"
                  className="h-6 bg-white p-1 rounded"
                />
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={fadeUp(0.8)}>
            <h3 className="text-lg font-semibold text-white mb-3">Stay Connected</h3>
            <p className="text-sm mb-4">
              Subscribe for updates on new publications, research insights & academic resources.
            </p>
            <form className="flex items-center space-x-2">
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 rounded-md text-gray-900 focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-[#373757] hover:bg-[#4a4a6a] text-white px-4 py-2 rounded-md"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* 🌐 Indexing Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 mb-10 text-center"
        >
          <h3 className="text-xl font-semibold mb-6 text-white">Our Indexing Partners</h3>

          <div className="relative overflow-hidden">
            {/* Continuous Scrolling Logos */}
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                ease: "linear",
                repeat: Infinity,
              }}
              className="flex space-x-12 w-max"
            >
              {[
                "/e8.jpg",
                "/e7.jpg",
              ].map((logo, i) => (
                <img
                  key={i}
                  src={logo}
                  alt="Indexing Partner"
                  className="h-12 w-auto opacity-90 hover:opacity-100 transition-all"
                />
              ))}

              {/* Duplicate logos for seamless loop */}
              {[
                "/e1.png",
                "/e2.jpg",
                "/e3.jpg",
                "/e4.jpg",
                "/e5.jpg",
                "/e6.jpg",
              ].map((logo, i) => (
                <img
                  key={`dup-${i}`}
                  src={logo}
                  alt="Indexing Partner Duplicate"
                  className="h-12 w-auto opacity-90 hover:opacity-100 transition-all"
                />
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 border-t border-gray-700 pt-6 text-center text-sm"
        >
          © {new Date().getFullYear()} ABHIJYOT INTERNATIONAL JOURNAL. All rights reserved.
        </motion.div>
      </motion.footer>

      {/* Back to Top Button */}
      {showTop && (
        <motion.button
          initial={{ opacity: 0, y: 50 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-[#373757] hover:bg-[#4a4a6a] text-white p-3 rounded-full shadow-lg"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </>
  );
}
