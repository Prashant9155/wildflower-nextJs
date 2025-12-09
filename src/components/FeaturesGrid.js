// src/components/FeaturesGrid.js
import { motion } from "framer-motion";
import img1 from "../assets/features/img.png"
import img2 from "../assets/features/img1.png"
import img3 from "../assets/features/img2.png"
import img4 from "../assets/features/img3.png"
import img5 from "../assets/features/img4.png"
import img6 from "../assets/features/img5.png"
import img7 from "../assets/features/img6.png"

const images = [img1, img2, img3, img4, img5, img6, img7];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

export default function FeaturesGrid() {
  return (
    <section className="w-full py-16 px-4 font-inter" id="features">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
           <span className="text-[10px] lg:text-sm font-medium text-[#000] flex items-center gap-1 mb-3 border border-gray-300 rounded-full w-fit py-1 px-4">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            Features
          </span>
          <h2 className="text-lg md:text-2xl lg:text-4xl font-bold leading-snug">
            Faster processes, reliable results
          </h2>
          <p className="text-gray-500 mt-2 lg:mt-3 text-xs lg:text-base">
            Powered by AI, Wildflower Labs simplifies your carbon accounting
            with built-in Scope 3 methodologies and scalable APIs.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="flex flex-col gap-6">
          {/* Row 1 - 2 images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.slice(0, 2).map((img, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={img}
                  alt={`feature-${i}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          {/* Row 2 - 3 images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {images.slice(2, 5).map((img, i) => (
              <motion.div
                key={i}
                custom={i + 2}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={img}
                  alt={`feature-${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          {/* Row 3 - 2 images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.slice(5, 7).map((img, i) => (
              <motion.div
                key={i}
                custom={i + 5}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={img}
                  alt={`feature-${i + 5}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
