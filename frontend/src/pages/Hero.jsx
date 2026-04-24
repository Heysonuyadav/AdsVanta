import React from "react";



const Hero = () => {
  return (
    <section id="Hero" style={{
      position: "absolute",
      inset: 0,
      background: "rgba(2, 6, 23, 0.6)",
      backdropFilter: "blur(30px)",
      zIndex: 1
    }} className="text-white bg-[#0d0d0e] min-h-screen flex items-center px-6 relative overflow-hidden" style={{
   
  
      backgroundSize: "200% 200%, 200% 200%, 200% 200%, 300% 300%",
      animation: "gradientShift 20s ease infinite",
      minHeight: "100vh",
      width: "100%",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff"
    }}>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
          Grow Your Business with
          <span className="text-blue-500"> High-Converting Ads</span>
        </h1>
        <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
          We help brands generate consistent leads and sales using data-driven Facebook & Instagram ad strategies.
        </p>

        <div className="mt-8 flex justify-center gap-4">

          <a href="https://wa.me/7481953933" target="_blank">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition">
              Get Free Consultation
            </button>
          </a>

          <a href="https://wa.me/7481953933" target="_blank">
            <button className="border border-gray-600 hover:border-white px-6 py-3 rounded-lg transition">
              WhatsApp
            </button>
          </a>

        </div>

        <p className="text-sm text-gray-500 mt-6">
          Trusted by growing businesses • Results-focused approach
        </p>

      </div>

    </section>
  );
};

export default Hero;