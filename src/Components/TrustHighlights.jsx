
import {
  FaShieldAlt,
  FaHome,
  FaBuilding,
  FaLeaf
} from "react-icons/fa";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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
  const sectionRef = useRef(null);

  // Track section scrolling
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <section
      ref={sectionRef}
      className="bg-white py-14 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {highlights.map((item, index) => {

          // Each card moves differently while scrolling
          const y = useTransform(
            scrollYProgress,
            [0, 0.5, 1],
            [40, 0, -40]
          );

          const opacity = useTransform(
            scrollYProgress,
            [0, 0.2, 0.8, 1],
            [0.5, 1, 1, 0.5]
          );

          const scale = useTransform(
            scrollYProgress,
            [0, 0.5, 1],
            [0.95, 1.05, 0.95]
          );

          return (
            <motion.div
              key={item.title}
              style={{
                y,
                opacity,
                scale
              }}
              transition={{ duration: 0.3 }}
              whileHover={{
                y: -10,
                scale: 1.07
              }}
              className="flex items-start gap-4 p-4 rounded-xl
                hover:bg-green-50
                hover:shadow-lg hover:shadow-green-900/10
                transition-colors duration-300"
            >

              {/* Animated Icon */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(34,197,94,0)",
                    "0 0 18px rgba(34,197,94,0.45)",
                    "0 0 0px rgba(34,197,94,0)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.4
                }}
                className="w-14 h-14 shrink-0 rounded-xl
                  bg-green-100 text-green-700
                  flex items-center justify-center text-2xl"
              >
                {item.icon}
              </motion.div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {item.description}
                </p>
              </div>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
};

export default TrustHighlights;
