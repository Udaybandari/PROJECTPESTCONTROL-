
import {
  FaUserShield,
  FaClipboardCheck,
  FaLeaf,
  FaHandshake,
  FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";

const features = [
  {
    icon: <FaUserShield />,
    title: "Professional Approach",
    description:
      "We focus on understanding your pest problem and selecting a suitable treatment approach."
  },
  {
    icon: <FaClipboardCheck />,
    title: "Planned Treatments",
    description:
      "Every pest problem is different. We aim to provide treatment solutions based on your requirements."
  },
  {
    icon: <FaLeaf />,
    title: "Responsible Practices",
    description:
      "We emphasize careful application and appropriate safety precautions during treatments."
  },
  {
    icon: <FaHandshake />,
    title: "Customer Focus",
    description:
      "We value clear communication and aim to make the service experience smooth and convenient."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="bg-green-950 py-20 px-6 relative overflow-hidden">

      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-green-800/40" />
      <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full border border-green-800/40" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-green-400 uppercase tracking-widest text-sm font-bold">
            Why Trinity?
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 leading-tight">
            Why Choose
            <span className="text-green-400"> Trinity Pest Control?</span>
          </h2>

          <p className="text-green-100/80 mt-5 leading-8">
            We focus on understanding your needs and providing
            practical pest management solutions for residential
            and commercial spaces.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-green-800 rounded-2xl p-8 hover:bg-green-900 hover:border-green-500 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-green-400 text-green-950 flex items-center justify-center text-3xl group-hover:bg-white transition-colors">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-white mt-7">
                {feature.title}
              </h3>

              <p className="text-green-100/70 text-sm leading-7 mt-4">
                {feature.description}
              </p>

              <div className="w-12 h-1 bg-green-400 rounded-full mt-7 group-hover:w-20 transition-all duration-300" />

            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-green-400 hover:bg-white text-green-950 px-8 py-4 rounded-full font-bold transition-all duration-300"
          >
            Talk to Our Team
            <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
