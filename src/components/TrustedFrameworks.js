// src/components/TrustedFrameworks.js
import Marquee from "react-fast-marquee";
import csrd from '../assets/features/loop-1.png'
import ghg from '../assets/features/loop-2.png'
import iso from '../assets/features/loop-3.png'
import cdp from '../assets/features/loop-4.png'
import sbt from '../assets/features/loop-5.png'

const logos = [csrd, ghg, iso, cdp, sbt];

export default function TrustedFrameworks() {
  return (
    <section className="w-full py-8 lg:py-16 px-4 font-inter bg-white">
      <div className="max-w-7xl mx-auto text-start">
        {/* Header */}
        <div className="mb-8">
           <span className="text-[10px] lg:text-sm font-medium text-[#000] flex items-center gap-1 mb-3 border border-gray-300 rounded-full w-fit py-1 px-4">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            Conformity
          </span>
          <h2 className="text-xl lg:text-3xl font-bold">
            Designed For Global Sustainability Frameworks
          </h2>
          <p className="text-gray-500 text-xs lg:text-base mt-3 max-w-2xl">
            Wildflower ensures your sustainability reporting aligns with the
            most recognized global frameworks, helping you stay audit-ready and
            future-proof.
          </p>
        </div>

        {/* Logos Marquee */}
        <Marquee
          pauseOnHover={true}
          speed={40}
          gradient={false}
          className="py-4"
        >
          {logos.map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center mx-4 lg:mx-12"
            >
              <img
                src={logo}
                alt={`framework-${i}`}
                className="lg:h-16 lg:w-auto w-8 h-8 object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
