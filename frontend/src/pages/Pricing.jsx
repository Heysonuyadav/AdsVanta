import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "$11",
    features: ["1 Ad Campaign", "Basic Targeting", "Email Support"],
  },
  {
    name: "Standard",
    price: "$30",
    features: ["3 Ad Campaigns", "Advanced Targeting", "Priority Support"],
   
  },
  {
    name: "Premium",
    price: "$50",
    features: ["Unlimited Ads", "Full Strategy", "24/7 Support"],
  },
];

const Pricing = () => {
  return (
    <section id="Pricing" className="bg-[#0d0e0e] text-white py-16 px-4 text-center">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Pricing Plans
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 ,
              backgroundColor: "rgba(37, 99, 235, 1)" 
            }}
            className={`p-6 rounded-2xl border transition ${
              plan.highlight
                ? "bg-gray-900 border-blue-500 scale-105"
                : "bg-gray-900 border-gray-700"
                }`}>
           <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">{plan.price}</p>
            <ul className="text-sm text-gray-300 mb-6 space-y-2">
              {plan.features.map((f, idx) => (
                <li key={idx}>✔ {f}</li>
              ))}
            </ul>
            <a
              href="https://wa.me/7481953933"
              target="_blank"
              rel="noreferrer"
            >
              <button
                className={`w-full py-2 rounded-lg font-medium transition ${
                  plan.highlight
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                Get Started
              </button>
            </a>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Pricing;