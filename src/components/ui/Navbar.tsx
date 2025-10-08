
/*import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, User } from "lucide-react";


interface LinkItem {
  name: string;
  path: string;
}
interface DropdownItem {
  name: string;
  links: LinkItem[];
}
interface CustomButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}


const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
}) => {
  const base =
    "px-4 py-2 font-semibold rounded-lg transition-colors duration-200 shadow-md";
  const primary = "bg-[#457b9d] text-white hover:bg-[#1d3557]";
  const secondary = "bg-[#f1faee] text-[#1d3557] hover:bg-[#e0f7f4]";
  return (
    <button
      className={`${base} ${variant === "primary" ? primary : secondary} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdowns: DropdownItem[] = [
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

  const handleMouseEnter = (name: string) => {
    if (window.innerWidth >= 768) setOpenDropdown(name);
  };
  const handleMouseLeave = () => {
    if (window.innerWidth >= 768) setOpenDropdown(null);
  };

  // Mobile click toggle
  const handleDropdownClick = (name: string) => {
    if (window.innerWidth < 768) {
      setOpenDropdown(openDropdown === name ? null : name);
    }
  };

  const closeAll = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <div className="relative w-full font-sans">
      
      <div className="relative w-full h-[320px] flex items-center justify-center text-center">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="/v1.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-white p-6 backdrop-blur-sm bg-black/40 rounded-xl border border-white/30 shadow-2xl">
          <img
            src="/w2.jpeg"
            alt="AD Eduxian Logo"
            className="mx-auto mb-4 w-24 h-24 object-contain rounded-full border-4 border-white shadow-xl"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://placehold.co/96x96/457b9d/ffffff?text=Logo";
            }}
          />
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-wider text-[#FFD700]">
            ABHIJYOT INTERNATIONAL JOURNAL
          </h1>
    
          <div className="mt-4 text-xs md:text-base font-medium opacity-80">
            <span className="mr-4 md:mr-6 p-1 border-r border-white/50">
              YEAR: 2025
            </span>
            <span>ISSN: XXXX-XXXX</span>
          </div>
        </div>
      </div>

    
      <header className="w-full bg-[#1d3557] shadow-2xl sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-3 px-6 md:px-10 gap-6">

    
          <nav className="flex items-center gap-4 md:gap-6 flex-wrap">

            
            <Link to="/admin" onClick={closeAll}>
              <CustomButton className="bg-[#373757] hover:bg-[#2a2a44] text-white">
                DASHBOARD
              </CustomButton>
            </Link>

          
            <Link to="/current-issue" onClick={closeAll}>
              <CustomButton className="bg-[#FFD700] text-black hover:bg-[#E6B800]">
                CURRENT ISSUE
              </CustomButton>
            </Link>

            
            {dropdowns.map((dropdown) => {
              const isPolicies = dropdown.name === "Policies";

              return (
                <div
                  key={dropdown.name}
                  className="relative flex items-center"
                  onMouseEnter={() => handleMouseEnter(dropdown.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className="cursor-pointer font-medium text-white px-3 py-2 rounded-lg hover:bg-white/20 flex items-center gap-1 transition-colors"
                    onClick={() => handleDropdownClick(dropdown.name)}
                  >
                    {dropdown.name}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 hidden md:inline-block ${
                        openDropdown === dropdown.name ? "rotate-180" : "rotate-0"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                
                  <div
                    className={`md:absolute top-full left-0 mt-2 md:w-56 bg-white text-gray-800 border border-gray-200 rounded-lg shadow-lg z-50 transition-all duration-200 ${
                      openDropdown === dropdown.name
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <ul className="flex flex-col p-2">
                      {dropdown.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            to={link.path}
                            className="block px-3 py-2 rounded-md hover:bg-gray-100 text-sm transition-colors"
                            onClick={closeAll}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                
                  {isPolicies && (
                    <div className="flex items-center gap-2 ml-2">
                      <Link to="/contact" onClick={closeAll}>
                        <CustomButton variant="secondary">CONTACT US</CustomButton>
                      </Link>
                      <Link to="/login" onClick={closeAll}>
                        <CustomButton variant="secondary">LOGIN</CustomButton>
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

        
          <div className="flex items-center gap-4">
      
            <div className="hidden md:block">
              <div className="flex items-center bg-white rounded-xl shadow-md overflow-hidden ring-1 ring-[#457b9d]/50 -mt-11">
                <input
                  type="text"
                  placeholder="Search journal..."
                  className="px-3 py-1.5 text-gray-800 text-sm focus:outline-none w-36 lg:w-56 bg-transparent"
                />
                <button className="bg-[#457b9d] h-full p-2 text-white hover:bg-[#1d3557] transition-colors">
                  <Search size={20} />
                </button>
              </div>
            </div>

            
            <Link to="/profile" onClick={closeAll}>
              <div className="w-10 h-10 rounded-full bg-[#FFD700] text-[#1d3557] flex items-center justify-center shadow-md hover:bg-[#E6B800] transition-colors cursor-pointer -mt-12">
                <User size={22} />
              </div>
            </Link>

          
            <button
              className="md:hidden p-2 rounded text-white hover:bg-white/20 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}*/

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, User } from "lucide-react";

interface LinkItem {
  name: string;
  path: string;
}
interface DropdownItem {
  name: string;
  links: LinkItem[];
}
interface CustomButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
}) => {
  const base =
    "px-4 py-2 font-semibold rounded-lg transition-colors duration-200 shadow-md";
  const primary = "bg-[#457b9d] text-white hover:bg-[#1d3557]";
  const secondary = "bg-[#f1faee] text-[#1d3557] hover:bg-[#e0f7f4]";
  return (
    <button
      className={`${base} ${
        variant === "primary" ? primary : secondary
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdowns: DropdownItem[] = [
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

  const handleMouseEnter = (name: string) => {
    if (window.innerWidth >= 768) setOpenDropdown(name);
  };
  const handleMouseLeave = () => {
    if (window.innerWidth >= 768) setOpenDropdown(null);
  };

  const handleDropdownClick = (name: string) => {
    if (window.innerWidth < 768) {
      setOpenDropdown(openDropdown === name ? null : name);
    }
  };

  const closeAll = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <div className="relative w-full font-sans">
      {/* Header Video Section */}
      <div className="relative w-full h-[320px] flex items-center justify-center text-center">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="/v1.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-white p-6 backdrop-blur-sm bg-black/40 rounded-xl border border-white/30 shadow-2xl">
          <img
            src="/w2.jpeg"
            alt="Journal Logo"
            className="mx-auto mb-4 w-24 h-24 object-contain rounded-full border-4 border-white shadow-xl"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://placehold.co/96x96/457b9d/ffffff?text=Logo";
            }}
          />
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-wider text-[#FFD700]">
            ABHIJYOT INTERNATIONAL JOURNAL
          </h1>

          <div className="mt-4 text-xs md:text-base font-medium opacity-80">
            <span className="mr-4 md:mr-6 p-1 border-r border-white/50">
              YEAR: 2025
            </span>
            <span>ISSN: XXXX-XXXX</span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="w-full bg-[#1d3557] shadow-2xl sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-3 px-6 md:px-10 gap-6">
          {/* Left Navigation */}
          <nav className="flex items-center gap-4 md:gap-6 flex-wrap">
            {/* Dashboard Button */}
            <Link to="/admin" onClick={closeAll}>
              <CustomButton className="bg-[#373757] hover:bg-[#2a2a44] text-white">
                DASHBOARD
              </CustomButton>
            </Link>

            {/* Current Issue */}
            <Link to="/current-issue" onClick={closeAll}>
              <CustomButton className="bg-[#FFD700] text-black hover:bg-[#E6B800]">
                CURRENT ISSUE
              </CustomButton>
            </Link>

            {/* Dropdowns */}
            {dropdowns.map((dropdown) => (
              <div
                key={dropdown.name}
                className="relative flex items-center"
                onMouseEnter={() => handleMouseEnter(dropdown.name)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className="cursor-pointer font-medium text-white px-3 py-2 rounded-lg hover:bg-white/20 flex items-center gap-1 transition-colors"
                  onClick={() => handleDropdownClick(dropdown.name)}
                >
                  {dropdown.name}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 hidden md:inline-block ${
                      openDropdown === dropdown.name ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                <div
                  className={`md:absolute top-full left-0 mt-2 md:w-56 bg-white text-gray-800 border border-gray-200 rounded-lg shadow-lg z-50 transition-all duration-200 ${
                    openDropdown === dropdown.name
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <ul className="flex flex-col p-2">
                    {dropdown.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          className="block px-3 py-2 rounded-md hover:bg-gray-100 text-sm transition-colors"
                          onClick={closeAll}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Buttons beside Policies */}
            <div className="flex items-center gap-2 ml-2">
              <Link to="/contact" onClick={closeAll}>
                <CustomButton variant="secondary">CONTACT US</CustomButton>
              </Link>
              <Link to="/login" onClick={closeAll}>
                <CustomButton variant="secondary">LOGIN</CustomButton>
              </Link>
              <Link to="/signup" onClick={closeAll}>
                <CustomButton variant="secondary">SIGNUP</CustomButton>
              </Link>
            </div>
          </nav>

          {/* Right: Search + Profile */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="hidden md:block">
              <div className="flex items-center bg-white rounded-xl shadow-md overflow-hidden ring-1 ring-[#457b9d]/50 -mt-20">
                <input
                  type="text"
                  placeholder="Search journal..."
                  className="px-3 py-1.5 text-gray-800 text-sm focus:outline-none w-36 lg:w-56 bg-transparent"
                />
                <button className="bg-[#457b9d] h-full p-2 text-white hover:bg-[#1d3557] transition-colors">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Profile Icon */}
            <Link to="/profile" onClick={closeAll}>
              <div className="w-10 h-10 rounded-full bg-[#FFD700] text-[#1d3557] flex items-center justify-center shadow-md hover:bg-[#E6B800] transition-colors cursor-pointer -mt-20">
                <User size={22} />
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded text-white hover:bg-white/20 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}



































