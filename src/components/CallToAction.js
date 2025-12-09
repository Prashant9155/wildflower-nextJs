
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="w-full pb-8 lg:py-16 px-4 bg-[#F4F5F5]" id="solutions">
      <div className="max-w-5xl mx-auto bg-black rounded-xl lg:rounded-2xl overflow-hidden px-6 md:px-12 py-16 flex flex-col items-center justify-center text-center text-white">

        {/* Content */}
        <img src="./logo-white.png" alt="white-logo" className="w-48 mb-5" />
        <h2 className="text-lg md:text-2xl lg:text-5xl font-semibold mb-4 lg:mb-10">
          Ready to Take Climate Action <br /> Beyond the Obvious?
        </h2>

        {/* Buttons */}
        <div className="flex flex-row justify-center gap-4 relative z-10">
             <a
            href="https://dashboard.wildflowerlabs.earth/"
            target="_blank"
            rel="noopener noreferrer"
          >
          <button
            className="flex items-center justify-center gap-1 lg:gap-4 px-2 py-1 lg:px-6 lg:py-2 bg-[#F26522] text-white font-medium text-sm lg:text-lg rounded-lg hover:opacity-90 transition "
            style={{ boxShadow: "4px 4px 0 0 #fff" }}
          >
            Get Started
            <ArrowRight size={20} strokeWidth={2.5} />
          </button>
          </a>
        </div>
      </div>
    </section>
  );
}
