
import {
  FaShieldAlt,
  FaHome,
  FaBuilding,
  FaLeaf
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaShieldAlt />,
    title: "Reliable Protection",
    description: "Professional pest management for your space."
  },
  {
    icon: <FaHome />,
    title: "Residential Services",
    description: "Protect your home and family from unwanted pests."
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Services",
    description: "Pest control solutions for offices and businesses."
  },
  {
    icon: <FaLeaf />,
    title: "Targeted Treatments",
    description: "Treatment approaches based on your pest problem."
  }
];

const TrustHighlights = () => {
  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
          >
            <div className="w-14 h-14 shrink-0 rounded-xl bg-green-100 text-green-700 flex items-center justify-center text-2xl">
              {item.icon}
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 mt-2 leading-6">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustHighlights;
