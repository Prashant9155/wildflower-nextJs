import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import dashboardImg from "../assets/hero/dashboardImg.png";
import cto from "../assets/hero/cto-btn.png";
import csrd from "../assets/features/loop-1.png";
import ghg from "../assets/features/loop-2.png";
import iso from "../assets/features/loop-3.png";
import cdp from "../assets/features/loop-4.png";
import sbt from "../assets/features/loop-5.png";
import bg from "../assets/hero/bg.png";
import Header from "./Header";

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden flex flex-col pb-8 lg:pb-32">
      {/* Background Layer */}
      <div
        className="absolute md:-top-80 -right-16 inset-0 -z-10 bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>
      <Header scrolled={scrolled} />

      <div className="flex-1 flex flex-col lg:flex lg:flex-row lg:items-start lg:text-start max-w-7xl mx-auto w-full px-4 md:px-0 pt-24 lg:pt-32 gap-1 lg:gap-0">
        {/* Left Content */}
        <div className="flex-1 flex-col items-center md:items-start text-center md:text-left lg:mt-2">
          <h1 className="text-[#000000] text-3xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[64px] lg:leading-[78px] font-bold mb-2  font-inter">
            Simplify Data,
            <br className="" /> Amplify Impact
          </h1>
          <p className="my-4 lg:my-4 text-xs lg:text-lg text-[#71717A] lg:max-w-lg">
            Wildflower Labs is a climate-tech platform focused on simplifying
            ESG and Scope 3 emissions tracking. We help enterprises engage
            suppliers, reduce carbon, and report confidently — all in one place.
          </p>

          {/* CTO button: show only on desktop */}
          <div className="flex items-center gap-8">
          <a
            href="https://dashboard.wildflowerlabs.earth/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block w-36 sm:w-44 md:w-48 mb-6 md:mb-0"
          >
            <img
              src={cto}
              alt="cto-btn"
              className="w-36 sm:w-44 md:w-48 mb-6 md:mb-0"
            />
          </a>
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("openContactOverlay"))
            }
            className="hidden md:block text-sm md:text-base font-medium  bg-[#FF5A1C] text-white px-6 py-4 rounded-xl"
          >
            Join Waitlist
          </button>
          </div>

          {/* Marquee: show only on desktop */}
          <div className="hidden lg:block mt-6 lg:mt-4 w-full">
            <Marquee
              gradient={false}
              speed={40}
              className="space-x-6 md:space-x-10"
            >
              <img
                src={csrd}
                alt="logo1"
                className="h-8 sm:h-10 mx-4 md:mx-8"
              />
              <img src={ghg} alt="logo2" className="h-8 sm:h-10 mx-4 md:mx-8" />
              <img src={iso} alt="logo3" className="h-8 sm:h-10 mx-4 md:mx-8" />
              <img src={cdp} alt="logo4" className="h-8 sm:h-10 mx-4 md:mx-8" />
              <img src={sbt} alt="logo5" className="h-8 sm:h-10 mx-4 md:mx-8" />
            </Marquee>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 justify-center items-center mb-1 md:mb-0 relative ">
          <img src={dashboardImg} alt="Dashboard Preview" className="w-full" />
          {/* CTO button: show only on mobile, overlayed */}
          <a
            href="
            https://dashboard.wildflowerlabs.earth/
            "
            target="_blank"
            rel="noopener noreferrer"
            className="block md:hidden absolute left-1/2 -bottom-4 transform -translate-x-1/2 w-36 sm:w-44"
            style={{ zIndex: 2 }}
          >
            <img src={cto} alt="cto-btn" className="w-36 sm:w-44" />
          </a>
        </div>
      </div>

      {/* Marquee: show only on mobile, at the bottom */}
      <div className="block md:hidden mt-12 mb-4 w-full bg-white py-2">
        <Marquee gradient={false} speed={30} className="space-x-6">
          <img src={csrd} alt="logo1" className="h-8 mx-4" />
          <img src={ghg} alt="logo2" className="h-8 mx-4" />
          <img src={iso} alt="logo3" className="h-8 mx-4" />
          <img src={cdp} alt="logo4" className="h-8 mx-4" />
          <img src={sbt} alt="logo5" className="h-8 mx-4" />
        </Marquee>
      </div>
    </section>
  );
}
