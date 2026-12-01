
import { useState } from "react";
import logo from "../assets/logo.jpg";
import { NavLink, Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Our Process", path: "/process" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const whatsappLink = "https://wa.me/919948817967";

  return (
    <header className="sticky top-0 z-50 bg-white">

      {/* Top Information Bar */}
      <div className="hidden md:block bg-green-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between text-sm">
          <p>Professional Pest Control | Residential & Commercial</p>
          <p>Safe • Reliable • Effective Protection</p>
        </div>
      </div>

      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">

          <div className="h-20 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <div className="relative w-60 h-16 flex items-center overflow-hidden">
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-green-700 rounded-full" />

                <img
                  src={logo}
                  alt="Trinity Pest Control"
                  className="w-full h-full object-contain object-left"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
          {/* Desktop Navigation */}
<div className="hidden lg:flex items-center gap-6">
  {links.map((link) => (
    <NavLink
      key={link.path}
      to={link.path}
      className={({ isActive }) =>
        `font-semibold transition-colors duration-300 ${
          link.name === "Gallery"
            ? "text-green-800"
            : isActive
            ? "text-green-800"
            : "text-gray-700 hover:text-green-800"
        }`
      }
    >
      {({ isActive }) => (
        <span className="relative inline-flex items-center">
          {link.name}

          {link.name === "Gallery" && (
            <span className="absolute -top-2 -right-3 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>
          )}

          {isActive && (
            <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-green-700 rounded-full" />
          )}
        </span>
      )}
    </NavLink>
  ))}
</div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">

              {/* WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex items-center gap-2 bg-green-600
                  hover:bg-green-500 text-white
                  px-4 py-3 rounded-full font-semibold
                  transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-xl" />
                <span>WhatsApp</span>
              </a>

              {/* Quote Button */}
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-green-950
                  hover:bg-green-800 text-white px-5 py-3
                  rounded-full font-semibold shadow-md
                  hover:shadow-lg hover:-translate-y-0.5
                  transition-all duration-300"
              >
                Get Free Quote →
              </Link>

            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-green-950 text-3xl"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "☰"}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-[500px] border-t" : "max-h-0"
          }`}
        >
          <div className="px-6 py-4 space-y-4 bg-white">

            {/* Mobile Links */}
            {/* Mobile Links */}
{links.map((link) => (
  <NavLink
    key={link.path}
    to={link.path}
    onClick={() => setMenuOpen(false)}
    className={({ isActive }) =>
      `flex items-center gap-2 font-medium transition-colors ${
        link.name === "Gallery"
          ? "text-green-700 font-bold"
          : isActive
          ? "text-green-800 font-bold"
          : "text-gray-700 hover:text-green-800"
      }`
    }
  >
    {link.name}

    {link.name === "Gallery" && (
      <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-bold">
        NEW
      </span>
    )}
  </NavLink>
))}
            {/* Mobile Quote Button */}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-green-950
                hover:bg-green-800 text-white rounded-full
                py-3 font-semibold"
            >
              Get Free Quote →
            </Link>

            {/* Mobile WhatsApp Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex items-center justify-center gap-2
                bg-green-600 hover:bg-green-500 text-white
                rounded-full py-3 font-semibold
                transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              WhatsApp Us
            </a>

          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
