// src/components/PlatformShowcase.js
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  LayoutDashboard,
  Gauge,
  Bot,
  Package,
  Link2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import img from "../assets/platform/onboard1.svg"
import img1 from "../assets/platform/onboard2.svg"
import img2 from "../assets/platform/onboard3.svg"
import img3 from "../assets/platform/dash1.svg"
import img4 from "../assets/platform/dash2.svg"
import img5 from "../assets/platform/scope1.svg"
import img6 from "../assets/platform/scope2.svg"
import img7 from "../assets/platform/scope3.svg"
import img8 from "../assets/platform/wild1.svg"
import img9 from "../assets/platform/wild2.svg"
import img10 from "../assets/platform/risk.svg"

// Each tab has an `images` array tied to its `id`
const tabs = [
  { id: "onboarding", label: "Onboarding", icon: Rocket, images: [img, img1, img2] },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, images: [img3, img4] },
  { id: "scopes", label: "Scopes", icon: Gauge, images: [img5, img6, img7] },
  { id: "ai", label: "Wild Labs AI", icon: Bot, images: [img8, img9] },
  { id: "scope3", label: "Scope 3", icon: Package, images: [img7] },
  { id: "suppliers", label: "Suppliers", icon: Link2, images: [img10] },
];

export default function PlatformShowcase() {
  const [activeTab, setActiveTab] = useState("scopes");
  const [indices, setIndices] = useState(Object.fromEntries(tabs.map(t => [t.id, 0])));
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];
  const images = currentTab.images || [];
  const idx = indices[activeTab] !== undefined ? indices[activeTab] : 0;

  const goTo = (nextIdx, dir) => {
    setDirection(dir);
    setIndices(prev => ({ ...prev, [activeTab]: nextIdx }));
  };
  const prev = () => goTo((idx - 1 + images.length) % images.length, -1);
  const next = () => goTo((idx + 1) % images.length, 1);

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section className="w-full py-8 lg:py-32 px-4 lg:px-6 font-inter bg-[#F4F5F5]">
      <div className="max-w-7xl mx-auto ">
        <span className="text-[10px] lg:text-sm font-medium text-[#000] flex items-center gap-1 mb-3 border border-gray-300 rounded-full w-fit py-1 px-4">
          <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
          Platform Overview
        </span>

        <h2 className="text-lg md:text-2xl lg:text-4xl font-bold mb-5 lg:mb-12">
          Discover The Platform
        </h2>

        {/* Tabs */}
        <div className="flex lg:justify-between items-center border-gray-200 px-1 md:px-12 overflow-x-auto flex-nowrap gap-8 md:gap-0 hide-scrollbar">
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`relative flex items-center gap-2 pb-2 lg:pb-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive ? "text-[#FF5400] border-gray-200" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Icon size={18} className="text-[#FF5400]" />
                {label}
                {isActive && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute bottom-0 lg:-left-5 -left-1 w-28 lg:w-36 h-[2px] bg-gray-500 rounded-lg"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Showcase */}
    {/* Showcase */}
<div className="relative w-full rounded overflow-hidden shadow-lg">
  {/* Fixed container height; allow vertical scroll inside, not page */}
  <div className="aspect-video relative overflow-x-hidden">
    <AnimatePresence mode="wait" custom={direction}>
 <motion.div
  key={`${activeTab}-${idx}`}
  custom={direction}
  variants={slideVariants}
  initial="enter"
  animate="center"
  exit="exit"
  transition={{ duration: 0.25 }}
  className="absolute inset-0 overflow-y-auto scroll-pass"
>
  <img
    src={images[idx]}
    alt={`${activeTab}-${idx + 1}`}
    className="block w-full h-auto"
  />
</motion.div>
    </AnimatePresence>
  </div>
</div>


        {/* Prev / Next controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prev}
            aria-label="Previous"
            className="h-8 w-8 rounded-full bg-[#FF5400] text-white grid place-items-center shadow-md"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="h-8 w-8 rounded-full bg-[#FF5400] text-white grid place-items-center shadow-md"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}




// // // src/components/PlatformShowcase.js
// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import {
// //   Rocket,
// //   LayoutDashboard,
// //   Gauge,
// //   Bot,
// //   Package,
// //   Link2,
// // } from "lucide-react"; // icons
// // import img from "./img.png";


// // const tabs = [
// //   { id: "onboarding", label: "Onboarding", icon: Rocket, image: img },
// //   { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, image: img },
// //   { id: "scopes", label: "Scopes", icon: Gauge, image: img },
// //   { id: "ai", label: "Wild Labs AI", icon: Bot, image: img },
// //   { id: "scope3", label: "Scope 3", icon: Package, image: img },
// //   { id: "suppliers", label: "Suppliers", icon: Link2, image: img },
// // ];

// // export default function PlatformShowcase() {
// //   const [activeTab, setActiveTab] = useState("scopes");

// //   return (
// //     <section className="w-full py-8 lg:py-20 px-6 font-inter bg-[#F4F5F5]">
// //       <div className="max-w-7xl mx-auto ">
// //         <span className="text-[10px] lg:text-sm font-medium text-[#000] flex items-center gap-1 mb-3 border border-gray-300 rounded-full w-fit py-1 px-4">
// //           <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
// //           Platform Overview
// //         </span>
// //         {/* Title */}
// //         <h2 className="text-lg md:text-2xl lg:text-4xl font-bold mb-8 lg:mb-12">Discover The Platform</h2>

// //         {/* Tab Navigation */}
// //         <div className="flex lg:justify-between items-center border-gray-200 px-1 md:px-12 overflow-x-auto flex-nowrap gap-8 md:gap-0 hide-scrollbar">
// //           {tabs.map(({ id, label, icon: Icon }) => {
// //             const isActive = activeTab === id;
// //             return (
// //               <button
// //                 key={id}
// //                 onClick={() => setActiveTab(id)}
// //                 className={`relative flex items-center gap-2 pb-1 lg:pb-3 text-sm font-medium transition-colors whitespace-nowrap ${
// //                   isActive
// //                     ? "text-[#FF5400]"
// //                     : "text-gray-500 hover:text-gray-700"
// //                 }`}
// //               >
// //                 <Icon size={18} className="text-[#FF5400]"/>
// //                 {label}
// //                 {isActive && (
// //                   <motion.div
// //                     layoutId="active-tab"
// //                     className="absolute bottom-0 lg:-left-5 w-28 lg:w-36 h-[2px] bg-[#FF5400] rounded-lg"
// //                   />
// //                 )}
// //               </button>
// //             );
// //           })}
// //         </div>

// //         {/* Image Showcase */}
// //         <div className="relative w-full rounded overflow-hidden shadow-lg">
// //           <div className="aspect-video relative">
// //             <AnimatePresence mode="wait">
// //               {tabs
// //                 .filter((t) => t.id === activeTab)
// //                 .map((tab) => (
// //                   <motion.img
// //                     key={tab.id}
// //                     src={tab.image}
// //                     alt={tab.label}
// //                     className="absolute inset-0 w-full h-full object-cover"
// //                     initial={{ opacity: 0, y: 20 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     exit={{ opacity: 0, y: -20 }}
// //                     transition={{ duration: 0.5 }}
// //                   />
// //                 ))}
// //             </AnimatePresence>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }
