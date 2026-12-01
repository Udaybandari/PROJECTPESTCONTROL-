
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { allPests } from "../data/ServicesData";
import PestIcon from "../Components/PestIcon";

const AllServices = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-green-50 to-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="inline-block bg-green-100 text-green-800 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest">
            Our Services
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-6">
            Complete
            <span className="text-green-700"> Pest Control </span>
            Solutions
          </h1>

          <p className="text-gray-600 text-lg mt-5 leading-8">
            Effective and reliable pest management services
            for a cleaner, safer and pest-free environment.
          </p>

        </div>

        {/* Pest Categories */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

          {allPests.map((pest, index) => (
            <div
              key={pest.name}
              className="group bg-white border border-gray-200 rounded-2xl p-5 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-green-300 transition-all duration-300"
            >

              <PestIcon
                icon={pest.icon}
                size="text-4xl"
              />

              <h3 className="font-bold text-gray-800 mt-4 group-hover:text-green-800 transition-colors">
                {pest.name}
              </h3>
                  <p className="text-gray-600 leading-7 mt-3">
                {pest.description}
                </p>
            </div>
          ))}

        </div>

        {/* Contact CTA */}
        <div className="mt-20 text-center bg-green-950 rounded-3xl py-12 px-6">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Need Professional Pest Control?
          </h2>

          <p className="text-green-100 mt-4 max-w-2xl mx-auto leading-7">
            Contact Trinity Pest Control today for reliable
            pest management solutions.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-8 bg-white text-green-900 px-8 py-4 rounded-full font-bold hover:bg-green-100 transition-all"
          >
            Get a Free Quote
            <FaArrowRight />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default AllServices;
