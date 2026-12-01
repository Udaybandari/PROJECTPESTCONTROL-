
import { useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Send Form Data Through EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const templateParams = {
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone,
      service_type: formData.service,
      message: formData.message,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Your enquiry has been sent successfully!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Unable to send enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Contact Details
  const contactDetails = [
    {
      icon: <FaPhoneAlt />,
      title: "Call Us",
      detail: "9948817967",
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      detail: "trinitypestcontrolservices@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Our Location",
      detail:
        "14-1-96, MGM Rd, Mattewada, Venu Rao Colony, Sherpura, Warangal, Telangana 506002",
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      detail: "9AM to 5PM",
    },
  ];

  return (
    <div className="bg-white border-2">

      {/* Contact Form - Top Section */}
      <section className="relative bg-[#f7faf7] py-11 md:py-2 px-5 md:px-8 overflow-hidden">

        {/* Background Decorations */}
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-60" />

        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-8">
            <Link to="/" className="hover:text-green-700">
              Home
            </Link>

            <span className="mx-2">/</span>

            <span className="text-green-800 font-semibold">
              Contact Us
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Content */}
            <div>

              <span className="inline-block text-green-800 uppercase tracking-widest font-bold text-sm bg-green-100 px-4 py-2 rounded-full">
                Get In Touch
              </span>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-gray-900 mt-6 leading-tight">
                Let's Protect Your
                <span className="text-green-700">
                  {" "}Space Together.
                </span>
              </h1>

              <p className="text-gray-600 text-base md:text-lg leading-8 mt-6 max-w-xl">
                Facing pest problems at your home or workplace?
                Get in touch with Trinity Pest Control. Share your
                requirements and let our team help you find a
                suitable pest management solution.
              </p>

              {/* Phone Highlight */}
              <div className="mt-9 bg-green-950 text-white rounded-2xl p-6 max-w-md shadow-xl">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-xl bg-green-800 flex items-center justify-center text-2xl text-green-300">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <p className="text-green-300 text-sm font-medium">
                      Need Immediate Assistance?
                    </p>

                    <a
                      href="tel:9948817967"
                      className="text-xl md:text-2xl font-bold hover:text-green-300 transition-colors"
                    >
                      9948817967
                    </a>
                  </div>

                </div>
              </div>

              {/* Additional Points */}
              <div className="mt-9 space-y-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-full bg-green-100 text-green-800 flex items-center justify-center text-xl">
                    <FaShieldAlt />
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900">
                      Professional Enquiry Support
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      Tell us about your pest control requirements.
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-full bg-green-100 text-green-800 flex items-center justify-center text-xl">
                    <FaArrowRight />
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900">
                      Easy Communication
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      Send your enquiry through our contact form.
                    </p>
                  </div>

                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-green-100 shadow-2xl rounded-3xl p-6 md:p-10">

              <div className="mb-8">

                <span className="text-green-700 font-bold uppercase tracking-widest text-xs">
                  Contact Our Team
                </span>

                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-3">
                  Send an Enquiry
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Fill in your details and tell us how we can help.
                </p>

              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Full Name */}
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
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition-all"
                  />
                </div>

                {/* Phone and Email */}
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
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition-all"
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
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition-all"
                    />
                  </div>

                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Required *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition-all"
                  >
                    <option value="">Select a service</option>

                    <option value="Termite Control">
                      Termite Control
                    </option>

                    <option value="Mosquito Control">
                      Mosquito Control
                    </option>

                    <option value="Cockroach Control">
                      Cockroach Control
                    </option>

                    <option value="Residential Pest Control">
                      Residential Pest Control
                    </option>

                    <option value="Commercial Pest Control">
                      Commercial Pest Control
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>
                </div>

                {/* Message */}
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
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-green-900 hover:bg-green-800 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Submit Enquiry"}

                  {!loading && <FaArrowRight />}
                </button>

                {/* Success / Error Message */}
                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm text-center font-medium ${
                      status.includes("successfully")
                        ? "text-green-700"
                        : "text-red-600"
                    }`}
                  >
                    {status}
                  </p>
                )}

                <p className="text-xs text-center text-gray-400">
                  Thank you for choosing Trinity Pest Control.
                </p>

              </form>

            </div>

          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="py-16 px-5 md:px-8 bg-white">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <span className="text-green-700 uppercase tracking-widest font-bold text-sm">
              Reach Us
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
              We're Here to Help
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Have questions? Contact Trinity Pest Control through
              any of the following channels.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {contactDetails.map((item, index) => (
              <div
                key={index}
                className="bg-[#f7faf7] rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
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
        </div>
      </section>

    </div>
  );
};

export default Contact;
