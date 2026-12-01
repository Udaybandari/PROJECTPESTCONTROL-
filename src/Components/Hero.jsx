
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaPhoneAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaCalendarCheck,
  FaUserShield,
  FaCheck
} from "react-icons/fa";

import { motion } from "framer-motion";

import heroImage from "../assets/hero.png";

// Continuous Pulse Animation
const pulseAnimation = {
  animate: {
    scale: [1, 1.12, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Floating Animation
const floatAnimation = {
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Glow Animation
const glowAnimation = {
  animate: {
    scale: [1, 1.08, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Small Label Animation
const labelAnimation = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

// First Heading Animation
const headingOne = {
  hidden: { opacity: 0, y: 70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut", delay: 0.2 },
  },
};

// Second Heading Animation
const headingTwo = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: "easeOut", delay: 0.4 },
  },
};

// Description Animation
const descriptionAnimation = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.6 },
  },
};

// Company Highlights Animation
const highlightsAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.8 },
  },
};

// Buttons Animation
const buttonAnimation = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut", delay: 1 },
  },
};

// Phone Number Animation
const phoneAnimation = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay: 1.1 },
  },
};

// Trust Points Container Animation
const trustContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 1.2,
    },
  },
};

// Individual Trust Point Animation
const trustItem = {
  hidden: { opacity: 0, x: -25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[650px] lg:min-h-[550px] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional pest control service"
          className="w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r
          from-[#082b20] via-[#082b20]/90 to-[#082b20]/30"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20">
        <div className="max-w-3xl">

          {/* Small Label */}
          <motion.div
            variants={labelAnimation}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2
              bg-green-500/20 border border-green-300/30
              rounded-full px-4 py-2 mb-7"
          >
            <FaShieldAlt className="text-green-300" />

            <span className="text-green-100 text-sm font-semibold">
              YOUR TRUSTED PEST CONTROL PARTNER
            </span>
          </motion.div>

          {/* Heading - Line 1 */}
          <motion.h1
            variants={headingOne}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl lg:text-7xl
              font-extrabold text-white leading-tight"
          >
            Protect Your Space.
          </motion.h1>

          {/* Heading - Line 2 */}
          <motion.h1
            variants={headingTwo}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl lg:text-7xl
              font-extrabold text-green-400 mt-2 leading-tight"
          >
            Live Pest Free.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={descriptionAnimation}
            initial="hidden"
            animate="visible"
            className="text-gray-200 text-base md:text-lg
              leading-8 mt-7 max-w-2xl"
          >
            Keep your home and workplace protected with
            professional pest management solutions from
            Trinity Pest Control. Reliable treatments for
            a cleaner, healthier environment.
          </motion.p>

          {/* Company Highlights */}
          <motion.div
            variants={highlightsAnimation}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-x-8 gap-y-5 mt-8"
          >
            {/* Experience */}
            <div className="flex items-center gap-3">
              <motion.div
                variants={pulseAnimation}
                animate="animate"
              >
                <FaCalendarCheck className="text-green-400 text-3xl" />
              </motion.div>

              <div>
                <h3 className="text-white font-bold text-lg">
                  Since 2008
                </h3>
                <p className="text-gray-300 text-sm">
                  Years of Experience
                </p>
              </div>
            </div>

            {/* Trained Technicians */}
            <div className="flex items-center gap-3">
              <motion.div
                variants={floatAnimation}
                animate="animate"
              >
                <FaUserShield className="text-green-400 text-3xl" />
              </motion.div>

              <div>
                <h3 className="text-white font-bold text-lg">
                  Trained Technicians
                </h3>
                <p className="text-gray-300 text-sm">
                  Skilled Professionals
                </p>
              </div>
            </div>

            {/* Certified & Licensed */}
            <div className="flex items-center gap-3">
              <motion.div
                variants={glowAnimation}
                animate="animate"
              >
               <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
  <FaCheck className="text-white text-lg" />
</div>
              </motion.div>

              <div>
                <h3 className="text-white font-bold text-lg">
                  Certified & Licensed
                </h3>
                <p className="text-gray-300 text-sm">
                  Professional Service
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main Buttons */}
          <motion.div
            variants={buttonAnimation}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 mt-9"
          >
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
          </motion.div>

          {/* Highlighted Mobile Number */}
          <motion.a
            href="tel:+919876543210"
            variants={phoneAnimation}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-4 mt-7
              px-5 py-3 rounded-xl
              bg-green-500/15 border border-green-400/40
              hover:bg-green-500/25 hover:border-green-400
              transition-all duration-300 group"
          >
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="bg-green-500 text-white p-3 rounded-full"
            >
              <FaPhoneAlt className="text-xl" />
            </motion.span>

            <span>
              <span className="block text-green-300 text-sm font-medium">
                Call Us Now
              </span>

              <span className="block text-white text-xl font-bold tracking-wide">
                +91 9948817967
              </span>
            </span>

            <FaArrowRight className="text-green-400 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          {/* Trust Points */}
          <motion.div
            variants={trustContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-x-7 gap-y-4 mt-10"
          >
            {[
              "Professional Service",
              "Reliable Solutions",
              "Residential & Commercial",
            ].map((item) => (
              <motion.div
                key={item}
                variants={trustItem}
                className="flex items-center gap-2 text-white text-sm"
              >
                <FaCheckCircle className="text-green-400" />
                {item}
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Decorative Bottom Shape */}
      <div
        className="absolute bottom-0 left-0 right-0 h-3
        bg-gradient-to-r from-green-800 via-green-400 to-green-800"
      />
    </section>
  );
};

export default Hero;
