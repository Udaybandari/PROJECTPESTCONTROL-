
import {
  FaUserShield,
  FaClipboardCheck,
  FaLeaf,
  FaHandshake,
  FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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

const cardVariants = [
  { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
  { hidden: { opacity: 0, y: 70 }, visible: { opacity: 1, y: 0 } },
  { hidden: { opacity: 0, y: 70 }, visible: { opacity: 1, y: 0 } },
  { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } }
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  // Track scrolling through this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <section
      ref={sectionRef}
      className="bg-green-950 py-20 px-6 relative overflow-hidden"
    >

      {/* Decorative Circles */}
      <motion.div
        style={{
          rotate: useTransform(scrollYProgress, [0, 1], [0, 90])
        }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-green-800/40"
      />

      <motion.div
        style={{
          rotate: useTransform(scrollYProgress, [0, 1], [0, -90])
        }}
        className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full border border-green-800/40"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >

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

        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => {

            const y = useTransform(
              scrollYProgress,
              [0, 0.5, 1],
              [25, 0, -25]
            );

            const glow = [
              "0 0 0px rgba(74,222,128,0)",
              "0 0 25px rgba(74,222,128,0.3)",
              "0 0 0px rgba(74,222,128,0)"
            ];

            return (
              <motion.div
                key={feature.title}
                variants={cardVariants[index]}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: "easeOut"
                }}
                style={{ y }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                className="group bg-white/5 border border-green-800 rounded-2xl p-8 hover:bg-green-900 hover:border-green-500 transition-colors duration-300"
              >

                {/* Animated Icon */}
                <motion.div
                  animate={{
                    boxShadow: glow
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.4,
                    ease: "easeInOut"
                  }}
                  whileHover={{ rotate: 12, scale: 1.15 }}
                  className="w-16 h-16 rounded-2xl bg-green-400 text-green-950 flex items-center justify-center text-3xl group-hover:bg-white transition-colors"
                >
                  {feature.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mt-7">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-green-100/70 text-sm leading-7 mt-4">
                  {feature.description}
                </p>

                {/* Animated Bottom Line */}
                <motion.div
                  initial={{ width: "3rem" }}
                  whileInView={{ width: "5rem" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5 + index * 0.15
                  }}
                  className="h-1 bg-green-400 rounded-full mt-7"
                />

              </motion.div>
            );
          })}

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mt-14"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-green-400 hover:bg-white text-green-950 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:-translate-y-1"
          >
            Talk to Our Team
            <FaArrowRight />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
