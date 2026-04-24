import React from "react";
import { motion } from "framer-motion";


const stats = [
  { number: "1200+", label: "Leads Generated" },
  { number: "$3K+", label: "Ad Spend Managed" },
  { number: "3X", label: "Average ROI" },
  { number: "100%", label: "Client Satisfaction" },
];

const Stats = () => {
  return (
    <section className="bg-[#0d0d0e] text-white py-16 px-4">
      
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

        {stats.map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(255, 255, 255, 5)",
              
            }}
            className="bg-gray-900 border border-gray-700 p-6 rounded-2xl"
          >

            <h3 className="text-3xl md:text-4xl font-bold text-blue-500 mb-2">
              {stat.number}
            </h3>
            <p className="text-sm text-gray-400">
              {stat.label}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Stats; 
