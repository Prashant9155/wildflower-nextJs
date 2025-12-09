// src/components/Footer.jsx
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import logo from "../assets/footer/flogo.png";
import icon from "../assets/footer/Linkedin.png";
import icon1 from "../assets/footer/Facebook.png";
import icon2 from "../assets/footer/Twitter.png";
import policies from "../data/policies.json"; // import JSON
import { Link } from "react-router-dom";

export default function Footer() {
  const [open, setOpen] = useState(null);

  const toggleSection = (section) => {
    setOpen(open === section ? null : section);
  };

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-white bg-white text-gray-800">
      {/* Desktop Footer */}
      <div className="hidden lg:max-w-4xl mx-auto lg:flex items-start my-6">
        {/* Logo & Newsletter */}
        <div className="flex-3 flex-col items-start">
          <img src={logo} alt="Wildflower Labs" className="w-1/4 mb-4" />
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
            />
            <button className="w-1/2 bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600">
              Enter Your Email
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2">
            We care about your data in our Privacy Policy
          </p>
        </div>

        {/* Support */}
        <div className="flex-1">
          <h4 className="font-semibold mb-6">Support</h4>
          <ul className="space-y-2">
            <li>
              <a href="#">Pricing</a>
            </li>
            <li>
              <a href="#">Documentation</a>
            </li>
            <li>
              <a href="#">Subscribe waitlist</a>
            </li>
            <li>
              <a href="#">Download</a>
            </li>
          </ul>
        </div>

        {/* Guides */}
        <div className="flex-1 ml-8">
          <h4 className="font-semibold mb-6">Guides</h4>
          <ul className="space-y-2">
            {policies.guides.map((guide, idx) => (
              <li key={idx}>
                <Link
                  to={`/policy/${guide.slug}`}
                  className="cursor-pointer"
                  onClick={scrollToTop}
                >
                  {guide.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="flex flex-col lg:hidden">
          <h4 className="font-semibold mb-4">Follow Us</h4>
        </div>
      </div>

      {/* Mobile/Tablet Footer */}
      <div className="md:hidden p-8">
        {/* Accordion Sections */}
        <div>
          {["Legal Pages", "Contact us", "Follow us"].map((section, idx) => (
            <div key={idx} className="border-b border-gray-200 py-3">
              <button
                className="w-full flex justify-between items-center font-medium text-gray-800"
                onClick={() => toggleSection(section)}
              >
                {section}
                {open === section ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              {open === section && (
                <div className="mt-2 text-gray-600 text-sm space-y-4">
                  {section === "Legal Pages" && (
                    <ul className="space-y-4">
                      {policies.guides.map((guide, idx) => (
                        <li key={idx}>
                          <Link
                            to={`/policy/${guide.slug}`}
                            className="cursor-pointer"
                            onClick={scrollToTop}
                          >
                            {guide.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section === "Contact us" && (
                    <p>Email: info@wildflowerlabs.com</p>
                  )}
                  {section === "Follow us" && (
                    <div className="lg:hidden flex items-center gap-2">
                      <a href="" target="black">
                        <img src={icon} alt="social-icon" className="w-4 h-4" />
                      </a>
                      <a href="" target="black">
                        <img
                          src={icon1}
                          alt="social-icon"
                          className="w-4 h-4"
                        />
                      </a>
                      <a href="" target="black">
                        <img
                          src={icon2}
                          alt="social-icon"
                          className="w-4 h-4"
                        />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-">
          <img src="/logo.png" alt="Wildflower Labs" className="w-1/2 my-2" />
          <h4 className="font-semibold mb-2">Newsletter</h4>
          <p className="text-xs text-gray-600 mb-3 mt-4">
            Sign up for Wildflower emails to be first to see new updates, news
            and offers.
          </p>
          <form className="relative">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="relative w-full bg-black rounded-lg p-2 text-white placeholder-white"
            />
            <button className="bg-white text-black absolute right-2 top-2  px-4 rounded">
              Sign Up
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full flex itmes-center justify-evenly border-t border-gray-200 py-4">
        <span className=" text-center text-xs lg:text-sm text-gray-500 px-4">
          Copyright © Wildflower. Trade Marks belongs to their respective
          owners. All rights reserved.
        </span>
        {/* follow items for desktop devices */}
        <div className="hidden lg:flex items-center gap-2">
          <a href="" target="black">
            <img src={icon} alt="social-icon" className="w-6 h-6" />
          </a>
          <a href="" target="black">
            <img src={icon1} alt="social-icon" className="w-6 h-6" />
          </a>
          <a href="" target="black">
            <img src={icon2} alt="social-icon" className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
