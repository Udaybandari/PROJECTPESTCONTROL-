
import { Link } from "react-router-dom";
import {
  FaBug,
  FaHome,

  FaShieldAlt,
  FaArrowRight,
  FaBuilding
} from "react-icons/fa";
import { FaMosquito } from "react-icons/fa6";
const services = [
  {
    icon: <FaBug />,
    title: "Termite Control",
    description:
      "Targeted treatments to help protect buildings, furniture and wooden structures from termite damage."
  },
  {
    icon: <FaMosquito />,
    title: "Mosquito Control",
    description:
      "Treatment solutions designed to help reduce mosquito activity around your property."
  },
  {
    icon: <FaHome />,
    title: "Residential Pest Control",
    description:
      "Pest management solutions for homes to create a cleaner and more comfortable living environment."
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Pest Control",
    description:
      "Pest management services for offices, shops and commercial properties."
  },
  {
    icon: <FaShieldAlt />,
    title: "Cockroach Control",
    description:
      "Targeted cockroach treatments for common hiding and breeding areas."
  },
  {
    icon: <FaBug />,
    title: "General Pest Management",
    description:
      "Solutions for identifying and managing common pest problems in your property."
  }
];

const Services = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-green-700 uppercase tracking-widest text-sm font-bold">
            What We Offer
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4">
            Our Pest Control
            <span className="text-green-700"> Services</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Explore pest management solutions designed for residential
            and commercial properties.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => (
            <div
              key={index}
              className="group border border-gray-200 rounded-2xl p-8 bg-white hover:bg-green-950 hover:border-green-950 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-green-100 text-green-800 flex items-center justify-center text-3xl group-hover:bg-green-800 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-6 group-hover:text-white transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7 mt-3 group-hover:text-green-100 transition-colors">
                {service.description}
              </p>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 mt-6 text-green-800 font-semibold group-hover:text-green-300 transition-colors"
              >
                Learn More
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 bg-green-900 hover:bg-green-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            Explore All Services
            <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Services;
