
import { useState } from "react";
import logo from "../assets/logo.jpg";
import { NavLink, Link } from "react-router-dom";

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
            <div className="hidden lg:flex items-center gap-7">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `font-semibold transition-colors duration-300 ${
                      isActive
                        ? "text-green-800"
                        : "text-gray-700 hover:text-green-800"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Quote Button */}
            <Link
              to="/contact"
              className="hidden lg:flex items-center gap-2 bg-green-900 hover:bg-green-800 text-white px-5 py-3 rounded-full font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Free Quote →
            </Link>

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
            menuOpen ? "max-h-96 border-t" : "max-h-0"
          }`}
        >
          <div className="px-6 py-4 space-y-4 bg-white">

            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block font-medium transition-colors ${
                    isActive
                      ? "text-green-800 font-bold"
                      : "text-gray-700 hover:text-green-800"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-green-900 hover:bg-green-800 text-white rounded-full py-3 font-semibold"
            >
              Get Free Quote →
            </Link>

          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
