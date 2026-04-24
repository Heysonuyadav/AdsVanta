import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0d0e0e] text-gray-300 px-6 py-10">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h2 className="text-xl font-bold text-white mb-2">AdVanta Ads</h2>
          <p className="text-sm">
            Helping businesses grow with high-converting Facebook & Instagram Ads strategies. 
            Contact us for a free consultation and start generating consistent leads and sales today!
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#service" className="hover:text-blue-400 transition-colors duration-200 relative group">Services</a></li>
            <li><a href="#pricing" className="hover:text-blue-400 transition-colors duration-200 relative group">Pricing</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition-colors duration-200 relative group">Contact</a></li>
            <li><a href="/careers" className="hover:text-blue-400 transition-colors duration-200 relative group">Careers</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-2">Contact</h3>
          <p className="text-sm  hover:text-blue-400">Mail:- ysonu3603@gmail.com</p>
          <p className="text-sm hover:text-blue-400">Phone:- +91 7481953933</p>
        </div>

      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AdVanta Ads. All rights reserved.
      </div>
      
    </footer>
  );
};

export default Footer;