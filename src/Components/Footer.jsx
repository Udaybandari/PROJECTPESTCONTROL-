
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import logo from "../assets/logo.jpg"

const Footer = () => {
  const services = [
    "Bed Bug Control",
    "Anti-Termite Treatment",
    "Cockroach Control",
    "Rodent Control",
    "General Pest Control",
    "Commercial Pest Control",
  ];

  return (
    <footer className="bg-[#092c20] text-white">

      {/* Newsletter / CTA Section */}
      <div className="max-w-7xl mx-auto px-6 pt-14">
        <div className="bg-[#145c3b] rounded-2xl p-8 md:p-10
                        flex flex-col md:flex-row
                        items-center justify-between gap-6">

          <div>
            <p className="text-green-200 text-sm font-semibold uppercase tracking-widest mb-2">
              Need Pest Control?
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Let's Protect Your Space Together.
            </h2>

            <p className="text-green-100 mt-2">
              Get in touch with Trinity Pest Control today.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 bg-white text-green-950
                       px-7 py-3 rounded-full font-bold
                       flex items-center gap-3
                       hover:bg-green-100 hover:gap-5
                       transition-all duration-300"
          >
            Get Free Quote
            <FaArrowRight />
          </Link>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-4 gap-12">

          {/* Company Details */}
          <div>
           <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-700 text-white shadow-md group-hover:bg-green-800 transition-colors">
    <FaShieldAlt className="text-2xl" />
  </div>

  <div className="flex flex-col">
    <h1 className="text-2xl font-extrabold tracking-wider text-white">
      TRINITY
    </h1>
    <span className="text-[10px] font-semibold tracking-[3px] text-green-400 uppercase">
      Pest Control
    </span>
  </div>
</Link>

            <p className="text-gray-300 leading-7 text-sm">
              Trinity Pest Control provides professional pest
              management solutions to help protect homes,
              workplaces and commercial spaces.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10
                           flex items-center justify-center
                           hover:bg-green-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10
                           flex items-center justify-center
                           hover:bg-green-600 transition"
              >
                <FaInstagram />
              </a>

            <a
  href="https://wa.me/919948817967"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with us on WhatsApp"
  className="w-10 h-10 rounded-full bg-white/10
             flex items-center justify-center
             hover:bg-green-600 transition"
>
  <FaWhatsapp />
</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300 text-sm">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Services", path: "/services" },
                { name: "Our Process", path: "/process" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-2
                               hover:text-green-300
                               hover:translate-x-1
                               transition-all duration-300"
                  >
                    <FaArrowRight className="text-xs text-green-400" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Our Services
            </h3>

            <ul className="space-y-4 text-gray-300 text-sm">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2
                             hover:text-green-300
                             transition-colors duration-300"
                >
                  <FaShieldAlt className="text-green-400 text-xs" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Contact Information
            </h3>

            <div className="space-y-5 text-sm text-gray-300">

              <div className="flex gap-4">
                <FaPhoneAlt className="text-green-400 mt-1" />
                <div>
                  <p className="font-semibold text-white">
                    Call Us
                  </p>
                  <p> +91 9948817967</p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaEnvelope className="text-green-400 mt-1" />
                <div>
                  <p className="font-semibold text-white">
                    Email Us
                  </p>
                  <p>trinitypestcontrolservices@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-green-400 mt-1" />
                <div>
                  <p className="font-semibold text-white">
                    Our Location
                  </p>
                  <p> 
                   Regd Office:14-1-96, MGM Rd, Mattewada, Venu Rao Colony, Sherpura, Warangal, Telangana 506002  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6
                        flex flex-col md:flex-row
                        justify-between items-center gap-4">

          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Trinity Pest Control.
            All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Professional Pest Management Solutions
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
