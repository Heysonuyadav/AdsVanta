import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappFloat = () => {
  return (
    <a
      href="https://wa.me/7481953933"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition transform hover:scale-110 z-50">
      <FaWhatsapp className="text-2xl" />
    </a>
  );
};

export default WhatsappFloat;