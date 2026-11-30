
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaShieldAlt
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Enquiry Details:", formData);

    alert("Thank you! Your enquiry has been submitted.");

    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      message: ""
    });
  };

  const contactDetails = [
    {
      icon: <FaPhoneAlt />,
      title: "Call Us",
      detail: "9948817967",
      link: null
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      detail: "trinitypestcontrolservices@gmail.com",
      link: null
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Our Location",
      detail: "14-1-96, MGM Rd, Mattewada, Venu Rao Colony, Sherpura, Warangal, Telangana 506002",
      link: null
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      detail: "9AM to  5PM",
      link: null
    }
  ];

  return (
    <div className="bg-white">

      {/* Contact Hero */}
      <section className="relative bg-green-950 py-24 px-6 overflow-hidden">

        <div className="absolute -right-20 -top-20 w-80 h-80 border border-green-800 rounded-full" />
        <div className="absolute -left-20 -bottom-32 w-96 h-96 border border-green-800 rounded-full" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">

          <span className="text-green-400 uppercase tracking-widest font-bold text-sm">
            Get In Touch
          </span>

       <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-5">
  Contact <span className="text-green-400">Trinity</span>
</h1>

<a
  href="tel:9948817967"
  className="inline-block mt-4 text-xl md:text-2xl font-bold text-green-400
  underline underline-offset-4 decoration-green-400
  transition-all duration-300 ease-in-out
  hover:text-white hover:scale-110 hover:decoration-white
  hover:drop-shadow-[0_0_12px_rgba(74,222,128,0.9)]"
>
  Call Us: 9948817967
</a>
          <p className="text-green-100/80 max-w-2xl mx-auto mt-6 leading-8">
            Have a pest problem? Let us know how we can help.
            Contact our team to discuss your pest management requirements.
          </p>

          <div className="flex justify-center items-center gap-2 text-sm text-green-200 mt-8">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </div>

        </div>
      </section>

      {/* Contact Details */}
      <section className="py-16 px-6 bg-[#f7faf7]">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition-all"
            >

              <div className="w-14 h-14 rounded-xl bg-green-100 text-green-800 flex items-center justify-center text-2xl">
                {item.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm mt-2 break-words">
                {item.detail}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* Left Content */}
          <div className="pt-5">

            <span className="text-green-700 uppercase tracking-widest font-bold text-sm">
              Let's Talk
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
              Tell Us About Your
              <span className="text-green-700"> Pest Problem</span>
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              Every property has different pest control requirements.
              Share your details and tell us about the issue you are facing.
              Our team can review your enquiry and discuss suitable next steps.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-800 flex items-center justify-center text-xl">
                  <FaShieldAlt />
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">
                    Professional Enquiry Support
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Tell us what kind of pest assistance you need.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-800 flex items-center justify-center text-xl">
                  <FaArrowRight />
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">
                    Clear Communication
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Share your requirements directly through our form.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-gray-200 shadow-xl rounded-3xl p-6 md:p-10">

            <h3 className="text-2xl font-bold text-gray-900">
              Send an Enquiry
            </h3>

            <p className="text-gray-500 text-sm mt-2 mb-8">
              Fill in the details below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Service Required *
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-green-700"
                >
                  <option value="">Select a service</option>
                  <option value="Termite Control">Termite Control</option>
                  <option value="Mosquito Control">Mosquito Control</option>
                  <option value="Cockroach Control">Cockroach Control</option>
                  <option value="Residential Pest Control">Residential Pest Control</option>
                  <option value="Commercial Pest Control">Commercial Pest Control</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Describe Your Problem *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your pest problem..."
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-green-700"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-green-900 hover:bg-green-800 text-white font-bold py-4 rounded-xl transition-all duration-300"
              >
                Submit Enquiry
                <FaArrowRight />
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
