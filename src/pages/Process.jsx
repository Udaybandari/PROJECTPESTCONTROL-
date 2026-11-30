
import {
  FaPhoneAlt,
  FaSearch,
  FaClipboardCheck,
  FaSprayCan,
  FaCheckCircle
} from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaPhoneAlt />,
    title: "Contact Us",
    description:
      "Get in touch with our team and explain your pest control requirements."
  },
  {
    number: "02",
    icon: <FaSearch />,
    title: "Inspection",
    description:
      "Identify the pest problem and understand the affected areas."
  },
  {
    number: "03",
    icon: <FaClipboardCheck />,
    title: "Treatment Plan",
    description:
      "Recommend a suitable treatment approach based on the inspection."
  },
  {
    number: "04",
    icon: <FaSprayCan />,
    title: "Pest Treatment",
    description:
      "Carry out the agreed pest management treatment."
  },
  {
    number: "05",
    icon: <FaCheckCircle />,
    title: "Follow-up",
    description:
      "Review the results and provide further guidance when needed."
  }
];

const Process= () => {
  return (
    <section className="bg-[#f5f8f5] py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-green-700 uppercase tracking-widest text-sm font-bold">
            How We Work
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4">
            Our Simple
            <span className="text-green-700"> Process</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            From your first enquiry to the treatment process,
            we follow a clear approach to understand and manage
            your pest control needs.
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center group">

              <div className="relative mx-auto w-20 h-20 rounded-2xl bg-green-900 text-white flex items-center justify-center text-3xl shadow-lg group-hover:bg-green-700 group-hover:-translate-y-2 transition-all duration-300">
                {step.icon}

                <span className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-green-400 text-green-950 text-sm font-bold flex items-center justify-center border-4 border-[#f5f8f5]">
                  {step.number}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mt-7">
                {step.title}
              </h3>

              <p className="text-sm text-gray-600 leading-7 mt-3">
                {step.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
