// src/components/SustainabilityInsights.js
import img1 from "../assets/sustainbility/img.png"
import img2 from "../assets/sustainbility/img1.png"
import img3 from "../assets/sustainbility/img2.png"

const features = [
  {
    title: "Supplier Emissions Intelligence",
    description:
      "Understand emissions tied to purchased goods, services, and capital goods. Easily engage suppliers and collect primary data with our automated request system.",
    image: img1,
  },
  {
    title: "Employee & Logistics Emissions",
    description:
      "Track emissions from business travel, commuting, freight (inbound/outbound), and leased assets—using built-in calculators and custom data inputs.",
    image: img2,
  },
  {
    title: "Product Lifecycle & Investment Impact",
    description:
      "Quantify downstream emissions from product usage, disposal, franchising, and financial investments—ensuring nothing is overlooked.",
    image: img3,
  },
];

export default function SustainabilityInsights() {
  return (
    <section className="w-full py-4 lg:py-20 px-4 font-inter bg-white" id="scope3">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Left content */}
        <div >
          <span className="text-[10px] lg:text-sm font-medium inline-flex items-center gap-2 text-[#000] bg-[#FFF9E6] px-3 py-1 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FFC857]" />
            Scope 3 Emissions
          </span>
          <h2 className="text-lg md:text-2xl lg:text-5xl font-bold leading-tight mb-4">
            Unlock Deeper Sustainability Insights
          </h2>
          <p className="text-gray-600 text-xs lg:text-lg lg:pr-12">
            Scope 3 emissions often make up over 70% of a company’s carbon
            footprint. Wildflower Labs helps you uncover, calculate, and act on
            these hidden emissions—across your value chain.
          </p>
        </div>

        {/* Right features */}
        <div className="flex flex-col gap-5 lg:gap-10 lg:pt-12">
          {features.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_auto] gap-0 lg:gap-6 items-start border-b pb-2 last:border-0"
            >
              <div>
                <h3 className="text-sm lg:text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-[9.42px] md:xs lg:text-sm text-gray-600">{item.description}</p>
              </div>
              <div className="w-24 lg:w-full lg:h-36 rounded-lg overflow-hidden shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
