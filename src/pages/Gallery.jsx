
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import gallery1 from "../assets/gallery-1.jpg";
import gallery3 from "../assets/gallery-2.jpg";
import gallery2 from "../assets/gallery-3.jpg";
import gallery4 from "../assets/gallery-4.jpg"

const galleryImages = [
  {
    image: gallery1,
    title: "Termite Treatment",
    category: "Pest Treatment"
  },
  {
    image: gallery2,
    title: "Residential Protection",
    category: "Home Services"
  },
  {
    image: gallery3,
    title: "Professional Inspection",
    category: "Inspection"
  },
  {
    image: gallery4,
    title: "Commercial Treatment",
    category: "Business Services"
  },
];

const Gallery = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-12">

          <div>
            <span className="text-green-700 uppercase tracking-widest text-sm font-bold">
              Our Work
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4">
              Our Treatment
              <span className="text-green-700"> Gallery</span>
            </h2>

            <p className="text-gray-600 mt-4 max-w-xl leading-7">
              Take a look at our pest management activities
              and treatment procedures.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-green-800 font-bold hover:gap-4 transition-all"
          >
            View All Photos <FaArrowRight />
          </Link>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative h-80 overflow-hidden rounded-2xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-transparent to-transparent opacity-90" />

              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="text-green-300 text-xs font-bold uppercase tracking-widest">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold mt-2">
                  {item.title}
                </h3>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Gallery;
