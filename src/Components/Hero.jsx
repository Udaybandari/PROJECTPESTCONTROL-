
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[650px] lg:min-h-[550px]   flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional pest control service"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r
          from-[#082b20] via-[#082b20]/90 to-[#082b20]/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20">

        <div className="max-w-3xl">

          {/* Small Label */}
          <div className="inline-flex items-center gap-2
            bg-green-500/20 border border-green-300/30
            rounded-full px-4 py-2 mb-7">

            <FaShieldAlt className="text-green-300" />

            <span className="text-green-100 text-sm font-semibold">
              YOUR TRUSTED PEST CONTROL PARTNER
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl
            font-extrabold text-white leading-tight">

            Protect Your Space.

            <span className="block text-green-400 mt-2">
              Live Pest Free.
            </span>

          </h1>

          {/* Description */}
          <p className="text-gray-200 text-base md:text-lg
            leading-8 mt-7 max-w-2xl">

            Keep your home and workplace protected with
            professional pest management solutions from
            Trinity Pest Control. Reliable treatments for
            a cleaner, healthier environment.

          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-9">

            <Link
              to="/services"
              className="flex items-center justify-center gap-3
                bg-green-600 hover:bg-green-500
                text-white font-bold px-8 py-4 rounded-full
                transition-all duration-300 hover:-translate-y-1
                shadow-lg shadow-green-950/30"
            >
              Explore Our Services
              <FaArrowRight />
            </Link>

            <Link
              to="/contact"
              className="flex items-center justify-center gap-3
                border border-white/60 text-white
                hover:bg-white hover:text-green-950
                font-bold px-8 py-4 rounded-full
                transition-all duration-300"
            >
              <FaPhoneAlt />
              Get Free Inspection
            </Link>

          </div>

          {/* Trust Points */}
          <div className="flex flex-wrap gap-x-7 gap-y-4 mt-10">

            {[
              "Professional Service",
              "Reliable Solutions",
              "Residential & Commercial",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-white text-sm"
              >
                <FaCheckCircle className="text-green-400" />
                {item}
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* Decorative Bottom Shape */}
      <div className="absolute bottom-0 left-0 right-0 h-3
        bg-gradient-to-r from-green-800 via-green-400 to-green-800" />

    </section>
  );
};

export default Hero;
