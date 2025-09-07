import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Container from "./ui/Container";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll position for navbar style change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to sections
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // close mobile menu after click
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <Container className="flex justify-between items-center py-4">
        {/* Logo */}
        <h1
          className={`text-2xl font-bold cursor-pointer ${
            isScrolled ? "text-[#424769]" : "text-white"
          }`}
          onClick={() => handleScroll("hero")}
        >
          Speakly
        </h1>

        {/* Desktop menu */}
        <ul
          className={`hidden md:flex space-x-8 font-medium ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}
        >
          <li
            onClick={() => handleScroll("hero")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Home
          </li>
          <li
            onClick={() => handleScroll("services")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Services
          </li>
          <li
            onClick={() => handleScroll("programs")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Programs
          </li>
          <li
            onClick={() => handleScroll("testimonials")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Testimonials
          </li>
        </ul>

        {/* Desktop button */}
        <div className="hidden md:block">
          <button
            className={`transition-colors duration-300 font-semibold px-6 py-2 rounded-xl shadow-md ${
              isScrolled
                ? "bg-yellow-300 text-[#424769] hover:bg-yellow-200"
                : "bg-white text-[#424769] hover:bg-gray-100"
            }`}
            onClick={() => handleScroll("contact")}
          >
            Contact Us
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden">
          {isOpen ? (
            <X
              className={`w-6 h-6 cursor-pointer ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <Menu
              className={`w-6 h-6 cursor-pointer ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </Container>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center space-y-4 py-6 font-medium text-gray-700">
            <li
              onClick={() => handleScroll("hero")}
              className="cursor-pointer hover:text-yellow-300"
            >
              Home
            </li>
            <li
              onClick={() => handleScroll("services")}
              className="cursor-pointer hover:text-yellow-300"
            >
              Services
            </li>
            <li
              onClick={() => handleScroll("programs")}
              className="cursor-pointer hover:text-yellow-300"
            >
              Programs
            </li>
            <li
              onClick={() => handleScroll("testimonials")}
              className="cursor-pointer hover:text-yellow-300"
            >
              Testimonials
            </li>
            <li>
              <button
                className="bg-gradient-to-r from-yellow-300 to-yellow-100 text-[#424769] font-semibold px-6 py-2  shadow-md hover:bg-yellow-200 transition"
                onClick={() => handleScroll("contact")}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
