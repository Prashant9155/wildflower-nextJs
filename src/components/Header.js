import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";
import logo from "../assets/footer/flogo.png";

function handleSmoothScroll(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Header({ scrolled }) {
  const [open, setOpen] = useState(false);

  return (
 <header
  className={`fixed top-0 right-0 w-full z-50 md:border-b border-[#E4E4E7] font-inter transition-colors duration-500 ${
    scrolled
      ? "bg-[linear-gradient(135deg,#F4F5F5_60%,#FF5400CC_70%,#F8C400_100%)]"
      : "bg-transparent"
  }`}
>
      {/* Top black bar */}
      {/* <Marquee
        className="bg-[#000000] text-white text-[10px] md:text-sm text-center py-4 space-x-6 md:space-x-10"
        gradient={false}
        speed={40}
      >
        From emissions tracking to supplier collaboration and audit-ready
        reporting
      </Marquee> */}

      {/* Main nav bar */}
      <div className="flex items-center justify-between max-w-7xl mx-auto py-3 px-4 lg:px-0">
        {/* Destop Logo */}
        <Link to="/" className="flex items-center gap-2 hidden lg:block">
          <img src="/desktop-logo.png" alt="Wildflower Labs" className="w-48" />
        </Link>
        {/* Mobile Logo */}
        <Link to="/" className="flex items-center gap-2 block lg:hidden">
          <img src="/logo.png" alt="Wildflower Labs" className="w-14" />
        </Link>

        {/* Hamburger button for small screens */}
        <button
          className="lg:hidden text-[#000]"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Nav Links */}
        <nav className="hidden lg:flex space-x-6 text-[#fff] ">
          <a
            href="#about"
            onClick={(e) => handleSmoothScroll(e, "about")}
            className="hover:text-black"
          >
            About Us
          </a>
          <a
            href="features"
            onClick={(e) => handleSmoothScroll(e, "features")}
            className="hover:text-black"
          >
            Features
          </a>
          <a
            href="solutions"
            onClick={(e) => handleSmoothScroll(e, "solutions")}
            className="hover:text-black"
          >
            Solutions
          </a>
          <a
            href="scope3"
            onClick={(e) => handleSmoothScroll(e, "scope3")}
            className="hover:text-black"
          >
            Scope 3
          </a>
        </nav>
      </div>

      {/* Animated Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed top-12 right-0 bottom-0 w-1/2 max-w-xs bg-[#FF5400]/90 px-6 py-8 z-50 lg:hidden shadow-lg"
          >
            <button
              className="absolute top-4 right-6 text-black"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            <nav className="flex flex-col space-y-6 text-white mt-12">
              <a
                href="#about"
                onClick={(e) => {
                  handleSmoothScroll(e, "about");
                  setOpen(false);
                }}
                className="hover:text-black"
              >
                About Us
              </a>
              <a
                href="#features"
                onClick={(e) => {
                  handleSmoothScroll(e, "features");
                  setOpen(false);
                }}
                className="hover:text-black"
              >
                Features
              </a>
              <a
                href="#solutions"
                onClick={(e) => {
                  handleSmoothScroll(e, "solutions");
                  setOpen(false);
                }}
                className="hover:text-black"
              >
                Solutions
              </a>
              <a
                href="#scope3"
                onClick={(e) => {
                  handleSmoothScroll(e, "scope3");
                  setOpen(false);
                }}
                className="hover:text-black"
              >
                Scope 3
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
