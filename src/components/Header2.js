import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";


function Header2() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Scroll and navigate handler
  const handleNavClick = (e, id) => {
    e.preventDefault();
    navigate("/", { replace: false });
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    setOpen(false);
  };

  return (
    <header className="fixed top-[1vw] left-[5vw] right-[5vw] z-50 mt-0 flex items-center justify-between rounded-full lg:bg-[#444444]/20  md:px-6 py-2 lg:shadow-sm">
      {/* Destop Logo */}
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
        className="md:hidden text-black"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-8 text-gray-50 font-medium">
        <a href="#features" onClick={(e) => handleNavClick(e, "features")}>
          Features
        </a>
        <a href="#resources" onClick={(e) => handleNavClick(e, "resources")}>
          Resources
        </a>
        <a href="#solutions" onClick={(e) => handleNavClick(e, "solutions")}>
          Solutions
        </a>
        <a href="#scope3" onClick={(e) => handleNavClick(e, "scope3")}>
          Scope 3
        </a>
        <a
          href="https://dashboard.wildflowerlabs.earth/"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-6 flex items-center gap-2 rounded-full bg-[#FFDE59] px-5 py-2 font-medium text-gray-900 hover:bg-yellow-500 transition"
        >
          Get Started <ArrowRight size={18} />
        </a>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed top-0 right-0 bottom-0 w-1/2 max-w-xs bg-[#FF5400]/90 px-6 py-8 z-50 md:hidden shadow-lg"
          >
            <button
              className="absolute top-5 right-4 text-black"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <nav className="flex flex-col space-y-6 text-white mt-8">
              <a
                href="#features"
                onClick={(e) => handleNavClick(e, "features")}
              >
                Features
              </a>
              <a
                href="#resources"
                onClick={(e) => handleNavClick(e, "resources")}
              >
                Resources
              </a>
              <a
                href="#solutions"
                onClick={(e) => handleNavClick(e, "solutions")}
              >
                Solutions
              </a>
              <a href="#scope3" onClick={(e) => handleNavClick(e, "scope3")}>
                Scope 3
              </a>
              <a
                href="https://dashboard.wildflowerlabs.earth/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center w-fit gap-[2px] rounded-full bg-[#FFDE59] p-2 font-medium text-sm text-gray-900 hover:bg-yellow-500 transition"
              >
                Get Started <ArrowRight size={18} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header2;
