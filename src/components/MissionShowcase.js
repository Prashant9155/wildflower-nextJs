import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "../assets/mission/img1.png";
import img2 from "../assets/mission/img2.png";
import img3 from "../assets/mission/img3.png";
import img4 from "../assets/mission/img4.png";
import img5 from "../assets/mission/img5.png";

const items = [
  {
    id: "esg",
    number: "01",
    title: "Scope 3 Focused",
    description:
      "Aligned with BRSR, CDP, and global ESG standards. Compliance and transparency built into every feature.",
    image: img1,
  },
  {
    id: "risk",
    number: "02",
    title: "Risk Prediction",
    description:
      "Predict ESG risks early using data-driven models that flag potential compliance gaps, operational inefficiencies, and emerging sustainability liabilities.",
    image: img2,
  },
  {
    id: "scope3",
    number: "03",
    title: "Automated Scope 3 Reporting",
    description:
      "Auto-capture Scope 3 data across suppliers, logistics, and operations — accelerating disclosures with traceable, audit-ready calculations and AI-powered insights.",
    image: img3,
  },
  {
    id: "iot",
    number: "04",
    title: "AI Anomaly Detection",
    description:
      "Detect data irregularities, reporting gaps, or compliance outliers in real time using adaptive AI models trained on ESG datasets.",
    image: img4,
  },
  {
    id: "streamline",
    number: "05", // fixed numbering
    title: "Streamlined Data Management",
    description:
      "Centralize your ESG data inputs, automate collection and validation, and ensure consistency across reports, dashboards, and regulatory frameworks.",
    image: img5,
  },
];

export default function MissionShowcase() {
  const [active, setActive] = useState("esg");

  return (
    <section className="w-full lg:py-16 py-6 px-4 font-inter" id="about">
      {/* Make grid items stretch to equal height */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:flex lg:items-start lg:justify-center gap-8 lg:gap-0 items-center">
        {/* Left Content */}
        <div className="lg:w-[55%] flex flex-col h-full">
          <span className="text-[10px] lg:text-sm font-medium text-[#000] flex items-center gap-1 mb-3 border border-gray-300 rounded-full w-fit py-1 px-4">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            About Us
          </span>

          <h2 className="lg:block hidden text-xl lg:text-5xl font-bold leading-snug mb-6">
            Our Mission: Empowering <br /> the Net-Zero Supply Chain
          </h2>
          <h2 className="lg:hidden block text-lg md:text-2xl lg:text-4xl font-bold leading-snug mb-4">
            Our Mission: Empowering the Net-Zero Supply Chain
          </h2>

          <p className="text-gray-600 mb-4 text-xs lg:hidden block italic">
            Wildflower Labs leverages IoT, satellite data, and AI data fusion to
            deliver scalable, real-time Scope 3 visibility and predictive risk
            insights across global supply chains.
          </p>

          <div className="space-y-2">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`w-full lg:w-3/4 text-left p-2 lg:p-4 rounded-lg lg:rounded-xl border transition ${
                    isActive
                      ? "bg-white/40 shadow-md border-gray-200"
                      : "border-transparent text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <div className="flex items-start gap-1 lg:gap-2">
                    <span
                      className={`text-[10px] lg:text-base font-bold ${
                        isActive ? "text-[#FF5400]" : "text-gray-400"
                      }`}
                    >
                      {item.number}.
                    </span>
                    <div>
                      <h3
                        className={`text-[10px] lg:text-base font-semibold ${
                          isActive ? "text-black" : "text-gray-400"
                        }`}
                      >
                        {item.title}
                      </h3>
                      {isActive && (
                        <p className="text-[8px] lg:text-sm text-gray-600 mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* <p className="text-gray-500 max-w-xl text-xs lg:text-sm mt-5 lg:mt-10 text-center lg:text-start">
            Wildflower Labs is a climate-tech platform focused on simplifying
            ESG and Scope 3 emissions tracking. We help enterprises engage
            suppliers, reduce carbon, and report confidently — all in one place.
          </p> */}
        </div>

        {/* Right Image Showcase */}
        {/* Make this column a flex container that fills the grid row height */}
        <div className="lg:w-[45%] relative w-full flex flex-col h-full lg:mt-12">
          <p className="text-gray-600 mb-2 lg:block hidden italic">
            Wildflower Labs leverages IoT, satellite data, and AI data fusion to
            deliver scalable, real-time Scope 3 visibility and predictive risk
            insights across global supply chains.
          </p>

          {/* Image Container - Adjusted for Full Image Height */}
          <div className="relative w-full overflow-x-hidden  flex justify-center items-center">
            <AnimatePresence mode="wait">
              {items
                .filter((i) => i.id === active)
                .map((item) => (
                  <motion.img
                    key={item.id}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-contain items-left"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  />
                ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
