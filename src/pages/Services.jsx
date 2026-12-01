
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../data/ServicesData";
import PestIcon from  "../Components/PestIcon"

const Services = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-b from-white to-green-50">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-block bg-green-100 text-green-800 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase">
            What We Offer
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5">
            Our Pest Control
            <span className="text-green-700"> Services</span>
          </h2>

          <p className="text-gray-600 mt-5 text-lg leading-8">
            Explore our professional pest management solutions designed
            for residential and commercial properties.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Pest Icon */}
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
                <PestIcon icon={service.icon} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-800 transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                {service.description}
              </p>

              {/* <Link
                to={`/services#${service.id}`}
                className="inline-flex items-center gap-2 mt-6 text-green-800 font-bold hover:text-green-600"
              >
                Learn More
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link> */}

            </div>
          ))}

        </div>

        {/* View All Services */}
        <div className="text-center mt-14">

          <Link
            to="/AllServices"
            className="inline-flex items-center gap-3 bg-green-900 hover:bg-green-700 text-white px-9 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            View All Services
            <FaArrowRight />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Services;
