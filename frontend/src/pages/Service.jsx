import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaBullseye,
  FaShoppingCart,
  FaMapMarkerAlt,
} from "react-icons/fa";

const goodthing = [
  {
    title: "Facebook Ads",
    icon: <FaFacebook />,
    desc: "High-converting ad campaigns to grow your brand on Facebook.",
  },
  {
    title: "Instagram Ads",
    icon: <FaInstagram />,
    desc: "Engaging creatives and strategies for Instagram growth.",
  },
  {
    title: "Lead Generation",
    icon: <FaBullseye />,
    desc: "Get high-quality leads for your business consistently.",
  },
  {
    title: "E-Commerce Ads",
    icon: <FaShoppingCart />,
    desc: "Boost your product sales with optimized ad funnels.",
  },
  {
    title: "Local Ads",
    icon: <FaMapMarkerAlt />,
    desc: "Reach nearby customers and grow your local business.",
  },
  {
    title: "Custom Solutions",
    icon: <FaBullseye />,
    desc: "Tailored ad strategies to meet your unique business needs."
  }
];

const Service = () => {
  return (
    <section id="Service" className="bg-[#0d0e0e] text-white py-16 px-4 text-center">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Our Services
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {goodthing.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900 border border-gray-700 p-6 rounded-2xl transition hover:border-blue-500">
           <div className="text-3xl text-blue-500 mb-4 flex justify-center">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-gray-400">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Service;