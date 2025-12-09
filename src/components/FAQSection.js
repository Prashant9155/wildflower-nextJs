import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is Wildflower Labs?",
    answer:
      "Wildflower Labs is a sustainability platform that helps organizations track emissions, manage suppliers, and leverage AI for better climate action.",
  },
  {
    question: "What is Scope 3 and why is it important?",
    answer:
      "Scope 3 emissions are indirect emissions that occur in a company’s value chain—such as from suppliers, logistics, and product usage. They often account for the majority of an organization’s carbon footprint and are crucial for accurate ESG reporting and meaningful climate action.",
  },
  {
    question: "How does Wild Labs AI assist with ESG compliance?",
    answer:
      "Wild Labs AI automates data collection, provides actionable insights, and ensures compliance with ESG standards to streamline sustainability reporting.",
  },
  {
    question: "Can I onboard my own suppliers to the platform?",
    answer:
      "Yes, you can easily invite and onboard your suppliers, enabling seamless collaboration and emissions tracking across your supply chain.",
  },
  {
    question: "How secure is my data on Wildflower Labs?",
    answer:
      "We use enterprise-grade encryption, strict access controls, and industry best practices to ensure your data remains secure and confidential.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 px-4">
      <div className="max-w-3xl mx-auto text-center mb-6 lg:mb-12">
        <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] lg:text-sm bg-gray-100 text-gray-700 rounded-full mb-4 border rounded-full ">
          <span className="w-2 h-2 rounded-full bg-[#FF5400]"></span> FAQs
        </span>
        <h2 className="text-lg lg:text-3xl font-bold">Frequently Asked Questions</h2>
        <p className="text-xs lg:text-sm text-gray-500 mt-2">
          Everything you need to know about Wildflower Labs, Scope 3 tracking,
          supplier management, and AI-powered sustainability insights.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="rounded-lg lg:rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <button
              className="w-full flex justify-between items-start gap-2 px-4 lg:px-6 py-4 text-left"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-gray-900 font-medium text-xs lg:text-base">{faq.question}</span>
              {activeIndex === index ? (
                <Minus className="text-[#FF5400] text-[8px] lg:text-xl border-[1px] lg:border-[2px] border-gray-200 rounded" />
              ) : (
                <Plus className=" text-gray-400 text-[8px] lg:text-xl border-[1px] lg:border-[2px] border-gray-200 rounded " />
              )}
            </button>

            {/* Animated Answer */}
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-4 lg:px-6 pb-4 text-gray-600 text-[10px] lg:text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
