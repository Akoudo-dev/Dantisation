import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import menu from "../assets/menu.svg";
import { ChevronDown } from "lucide-react";

const Navbar = ({ onBookOnlineClick }) => {
  const navLinks = [
    { name: "The Clinic", path: "/" },
    { name: "Services", path: "/" },
    { name: "Blog", path: "/" },
    { name: "Contact", path: "/" },
  ];

  const services = [
    "Consultation générale",
    "Blanchiment dentaire",
    "Orthodontie",
    "Implants dentaires",
    "Soins esthétiques",
    "Chirurgie buccale",
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openServiceMobile, setOpenServiceMobile] = useState(false);
  
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      setIsScrolled(true);
      return;
    } else setIsScrolled(false);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center text-white justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${
        isScrolled
          ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4"
          : "py-4 md:py-6"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={logo}
          alt="logo"
          className={`h-9 ${isScrolled ? "invert opacity-80" : ""}`}
        />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) =>
          link.name === "Services" ? (
            <div key={i} className="relative group">
              <button
                className={`group flex flex-col gap-0.5 ${
                  isScrolled ? "text-gray-700" : ""
                }`}
              >
                {link.name}
                <div
                  className={`${
                    isScrolled ? "bg-gray-700" : "bg-white"
                  } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
                />
              </button>
              {/* Dropdown Services */}
              <div className="absolute left-0 top-full mt-2 w-48 bg-white text-gray-700 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300">
                <ul className="flex flex-col">
                  {services.map((service, idx) => (
                    <li
                      key={idx}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <Link
              key={i}
              to={link.path}
              className={`group flex flex-col gap-0.5 ${
                isScrolled ? "text-gray-700" : ""
              }`}
            >
              {link.name}
              <div
                className={`${
                  isScrolled ? "bg-gray-700" : "bg-white"
                } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
              />
            </Link>
          )
        )}
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={onBookOnlineClick}
          className={`bg-[#49B9FF]/50 px-3.5 py-1 rounded-full ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}
        >
          Book Online
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        <img
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          src={menu}
          alt="menu"
          className={`h-4  cursor-pointer ${isScrolled ? "invert" : ""}`}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 18L18 6M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {navLinks.map((link, i) =>
          link.name === "Services" ? (
            <div key={i} className="flex flex-col items-center">
              <button
                className="text-gray-700 font-medium flex items-center gap-1"
                onClick={() => setOpenServiceMobile(!openServiceMobile)}
              >
                {link.name}
                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    openServiceMobile ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openServiceMobile && (
                <ul className="mt-2 flex flex-col gap-2">
                  {services.map((service, idx) => (
                    <li
                      key={idx}
                      className="text-gray-600 hover:text-black cursor-pointer"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Link
              key={i}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-700 hover:text-black transition-colors"
            >
              {link.name}
            </Link>
          )
        )}

        {/* Mobile Book Online */}
        <button
          onClick={() => {
            setIsMenuOpen(false);
            onBookOnlineClick();
          }}
          className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full text-white"
        >
          Book Online
        </button>
      </div>
    </nav>
  );
};

export default Navbar;