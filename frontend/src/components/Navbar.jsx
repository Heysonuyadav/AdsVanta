import React from "react";
import { useState, useEffect } from "react";
import logo from "../assets/AdVanta-logo-transparent.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Close mobile menu when clicking outside or on escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.mobile-menu') && !event.target.closest('.hamburger')) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('click', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0d0e0e]/95 backdrop-blur-md text-white flex justify-between items-center px-4 md:px-6 py-3 md:py-4 z-50 border-b border-[#0d0e0e]">
      <div className="flex items-center gap-2 font-bold text-xl md:text-2xl tracking-wide">
        <img
          src={logo}
          alt="AdVanta Logo"
          className="h-10 md:h-14 w-auto object-contain bg-gray-300 rounded-full drop-shadow-[0_0_8px_rgba(59,130,246,0.4)]"
        />
        <span className="hidden sm:block">AdsVanta</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 text-sm md:text-base">
        <a href="#Hero" className="hover:text-blue-400 transition-colors duration-200 relative group">
          Home
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
        </a>
        <a href="#Service" className="hover:text-blue-400 transition-colors duration-200 relative group">
          Service
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
        </a>
        <a href="#Pricing" className="hover:text-blue-400 transition-colors duration-200 relative group">
          Pricing
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
        </a>
        <a href="#Contact" className="hover:text-blue-400 transition-colors duration-200 relative group">
          Contact
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden hamburger p-2 rounded-lg hover:bg-slate-800/50 transition-colors duration-200"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <div className="w-6 h-5 flex flex-col justify-center items-center relative">
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
        </div>
      </button>

      {/* Mobile Menu */}
      <div className={`mobile-menu absolute top-full left-0 w-full bg-[#0d0e0e]/98 backdrop-blur-md border-b border-slate-800/50 md:hidden transition-all duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="px-4 py-6">
          <ul className="flex flex-col gap-4 text-base">
            <li>
              <a
                href="#Hero"
                onClick={handleLinkClick}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800/50 transition-colors duration-200 hover:text-blue-400"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#Service"
                onClick={handleLinkClick}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800/50 transition-colors duration-200 hover:text-blue-400"
              >
                Service
              </a>
            </li>
            <li>
              <a
                href="#Pricing"
                onClick={handleLinkClick}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800/50 transition-colors duration-200 hover:text-blue-400"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#Contact"
                onClick={handleLinkClick}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800/50 transition-colors duration-200 hover:text-blue-400"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;