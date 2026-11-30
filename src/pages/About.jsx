
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt
} from "react-icons/fa";

import aboutImage from "../assets/hero.png";

const About = () => {
  const features = [
    "Residential pest control",
    "Commercial pest management",
    "Targeted pest treatments",
    "Professional service approach"
  ];

  return (
    <section className="bg-[#f7faf7] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* Image */}
        <div className="relative">
          <img
            src={aboutImage}
            alt="Pest control professional providing treatment"
            className="w-full h-[350px] md:h-[480px] object-cover rounded-2xl shadow-xl"
          />

          <div className="absolute -bottom-6 -right-3 md:-right-6 bg-green-800 text-white p-6 rounded-xl shadow-lg">
            <FaShieldAlt className="text-3xl mb-2 text-green-300" />
            <p className="font-bold text-lg">Trinity Pest Control</p>
            <p className="text-sm text-green-100">
              Protection for your space
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="pt-6 lg:pt-0">
          <span className="text-green-700 font-bold uppercase tracking-widest text-sm">
            About Our Company
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
            A Cleaner Space.
            <span className="block text-green-700">
              A Safer Environment.
            </span>
          </h2>

          <p className="text-gray-600 leading-8 mt-6">
            At Trinity Pest Control, we focus on helping homes and
            businesses manage unwanted pests through targeted pest
            management solutions. Our goal is to create cleaner,
            more comfortable spaces with a professional approach.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Whether you need residential or commercial pest control,
            we aim to understand your requirements and recommend
            suitable treatment solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600 shrink-0" />
                <span className="text-gray-800 font-medium text-sm">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-3 mt-9 bg-green-800 hover:bg-green-900 text-white px-7 py-4 rounded-lg font-semibold transition duration-300"
          >
            Learn More About Us
            <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default About;
