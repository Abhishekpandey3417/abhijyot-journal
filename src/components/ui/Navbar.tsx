/*import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdowns = [
    {
      name: "About",
      links: [
        { name: "About Journal", path: "/about-journal" },
        { name: "Why Journal", path: "/why-journal" },
        { name: "Mission & Vision", path: "/mission-vision" },
      ],
    },
    {
      name: "Committee",
      links: [
        { name: "Editorial-Board", path: "/editorial-board" },
        { name: "Advisory-Board", path: "/advisory-board" },
        { name: "Reviewer-Board", path: "/reviewer-board" },
      ],
    },
    {
      name: "Archives",
      links: [
        { name: "Current Issue", path: "/current-issue" },
        { name: "Past Issue", path: "/past-issue" },
        { name: "Special Issue", path: "/special-issue" },
      ],
    },
    {
      name: "For Authors",
      links: [
        { name: "Publication Ethics", path: "/publication-ethics" },
        { name: "Peer review & Plagiarism", path: "/peer-review-and-plagiarism" },
      ],
    },
    {
      name: "Policies",
      links: [
        { name: "Publication Charges", path: "/publication-charges" },
        { name: "Content Policy", path: "/content-policy" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Submit Manuscript", path: "/submit-manuscript" },
      ],
    },
  ];

  return (
    <div className="relative w-full">
      <div className="relative w-full h-[320px] flex items-center justify-center text-center">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="/v1.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="relative z-20 text-white px-6 mt-10 md:-mt-16">
          <img
            src="/v5.jpeg"
            alt="AD Eduxian Logo"
            className="mx-auto mb-4 w-24 h-24 object-contain bg-transparent"
          />
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            AD EDUXIAN JOURNAL
          </h1>
          <p className="text-lg md:text-xl font-semibold max-w-3xl mx-auto -mt-2">
            (A QUARTERLY MULTIDISCIPLINARY BLIND PEER REVIEWED & REFEREED ONLINE
            INTERNATIONAL JOURNAL)
          </p>
          <div className="mt-3 text-sm md:text-base">
            <span className="mr-4">YEAR: 2024</span>
            <span>ISSN: 3048-7951</span>
          </div>
        </div>

      </div>
      <header className="w-full bg-white shadow-md border-t border-gray-200 z-30">
        <div className="container mx-auto flex flex-wrap justify-between items-center py-3 px-6 gap-4">
          <button
            className="md:hidden p-2 rounded hover:bg-gray-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <nav
            className={`flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-8 w-full md:w-auto transition-all duration-300 ${mobileMenuOpen
                ? "max-h-screen"
                : "max-h-0 md:max-h-full overflow-hidden md:overflow-visible"
              }`}
          >
            <div className="md:mr-4 mb-2 md:mb-0">
              <Link to="/admin">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Button>
              </Link>
            </div>
            {dropdowns.map((dropdown) => (
              <div
                key={dropdown.name}
                className="relative md:mb-0 mb-2"
                onMouseEnter={() => setOpenDropdown(dropdown.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="cursor-pointer font-semibold px-4 py-2 rounded hover:bg-gray-100 w-full text-left md:text-center">
                  {dropdown.name}
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-60 bg-white text-black border border-gray-200 rounded-lg shadow-lg z-50 transition-all duration-200 md:block ${openDropdown === dropdown.name
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2 md:opacity-0 md:invisible"
                    }`}
                >
                  <ul className="flex flex-col p-4 gap-2">
                    {dropdown.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          className="block px-2 py-1 rounded hover:bg-gray-200"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="flex flex-col md:flex-row md:gap-4 gap-2 mt-2 md:mt-0">
              <Link to="/login">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}*/

import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdowns = [
    {
      name: "About",
      links: [
        { name: "About Journal", path: "/about-journal" },
        { name: "Why Journal", path: "/why-journal" },
        { name: "Mission & Vision", path: "/mission-vision" },
      ],
    },
    {
      name: "Committee",
      links: [
        { name: "Editorial-Board", path: "/editorial-board" },
        { name: "Advisory-Board", path: "/advisory-board" },
        { name: "Reviewer-Board", path: "/reviewer-board" },
      ],
    },
    {
      name: "Archives",
      links: [
        // ✅ still points to same page
        { name: "Current Issue", path: "/current-issue" },
        { name: "Past Issue", path: "/past-issue" },
        { name: "Special Issue", path: "/special-issue" },
      ],
    },
    {
      name: "For Authors",
      links: [
        { name: "Publication Ethics", path: "/publication-ethics" },
        { name: "Peer review & Plagiarism", path: "/peer-review-and-plagiarism" },
      ],
    },
    {
      name: "Policies",
      links: [
        { name: "Publication Charges", path: "/publication-charges" },
        { name: "Content Policy", path: "/content-policy" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Submit Manuscript", path: "/submit-manuscript" },
      ],
    },
  ];

  return (
    <div className="relative w-full">
      {/* Top section with video + logo */}
      <div className="relative w-full h-[320px] flex items-center justify-center text-center">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="/v1.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Logo + Journal Info */}
        <div className="relative z-20 text-white px-6 mt-10 md:-mt-16">
          <img
            src="/v5.jpeg"
            alt="AD Eduxian Logo"
            className="mx-auto mb-4 w-24 h-24 object-contain bg-transparent"
          />
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            AD EDUXIAN JOURNAL
          </h1>
          <p className="text-lg md:text-xl font-semibold max-w-3xl mx-auto -mt-2">
            (A QUARTERLY MULTIDISCIPLINARY BLIND PEER REVIEWED & REFEREED ONLINE
            INTERNATIONAL JOURNAL)
          </p>
          <div className="mt-3 text-sm md:text-base">
            <span className="mr-4">YEAR: 2024</span>
            <span>ISSN: 3048-7951</span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="w-full bg-white shadow-md border-t border-gray-200 z-30">
        <div className="container mx-auto flex flex-wrap justify-between items-center py-3 px-6 gap-4">
          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded hover:bg-gray-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Navigation links */}
          <nav
            className={`flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-8 w-full md:w-auto transition-all duration-300 ${
              mobileMenuOpen
                ? "max-h-screen"
                : "max-h-0 md:max-h-full overflow-hidden md:overflow-visible"
            }`}
          >
            {/* Dashboard button */}
            <div className="md:mr-4 mb-2 md:mb-0">
              <Link to="/admin">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Button>
              </Link>
            </div>

            {/* ✅ New Top-Level Current Issue Navbar */}
            <div className="md:mr-4 mb-2 md:mb-0">
              <Link to="/current-issue">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Current Issue
                </Button>
              </Link>
            </div>

            {/* Dropdown menus */}
            {dropdowns.map((dropdown) => (
              <div
                key={dropdown.name}
                className="relative md:mb-0 mb-2"
                onMouseEnter={() => setOpenDropdown(dropdown.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="cursor-pointer font-semibold px-4 py-2 rounded hover:bg-gray-100 w-full text-left md:text-center">
                  {dropdown.name}
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-60 bg-white text-black border border-gray-200 rounded-lg shadow-lg z-50 transition-all duration-200 md:block ${
                    openDropdown === dropdown.name
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2 md:opacity-0 md:invisible"
                  }`}
                >
                  <ul className="flex flex-col p-4 gap-2">
                    {dropdown.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          className="block px-2 py-1 rounded hover:bg-gray-200"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Login + Contact buttons */}
            <div className="flex flex-col md:flex-row md:gap-4 gap-2 mt-2 md:mt-0">
              <Link to="/login">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="secondary"
                  className="hover:bg-gray-100 w-full md:w-auto"
                  style={{ backgroundColor: "#373757", color: "#ffffff" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}



