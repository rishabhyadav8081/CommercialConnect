import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row p-10 gap-10 md:gap-15">
      {/* Column 1 */}
      <div className="rounded-4xl p-5 bg-[blue] w-full md:w-[390px] h-auto md:h-[400px] flex flex-col gap-9">
        <div className="text-2xl font-bold tracking-tighter">LEGAL</div>
        <div className="text-2xl font-light tracking-tight border-b-1 hover:text-green-400 transition-colors duration-300">License</div>
        <div className="text-2xl font-light border-b-1 hover:text-green-400 transition-colors duration-300">STYLE GUIDE</div>
        <div className="text-2xl font-light border-b-1 hover:text-green-400 transition-colors duration-300">CHANGELOG</div>
        <div className="text-2xl font-light border-b-1 hover:text-green-400 transition-colors duration-300">404 Page</div>
      </div>

      {/* Column 2 */}
      <div className="rounded-4xl p-5 bg-[blue] w-full md:w-[400px] h-auto md:h-[400px] flex flex-col gap-6">
        <div className="text-2xl font-bold tracking-tighter">GET IN TOUCH</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">X</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">SOCIAL</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">hello@8am.design</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">LINKEDIN</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">Instagram</div>
        <div className="font-light text-md hover:text-green-400 transition-colors duration-300 border-b-1">DISCORD</div>
      </div>

      {/* Column 3 */}
      <div className="rounded-4xl p-5 bg-[#07c607] w-full md:w-[500px] h-auto md:h-[400px] text-black flex flex-col gap-10">
        <div className="text-2xl font-bold tracking-tighter">NEXT EVENT</div>
        <div className="font-light hover:text-blue-600 transition-colors duration-300 border-b-1 text-2xl">UX RESEARCH</div>
        <div className="font-light hover:text-blue-600 transition-colors duration-300 border-b-1 text-2xl">CONTENT CREATOR</div>
        <div className="font-light hover:text-blue-600 transition-colors duration-300 border-b-1 text-2xl">MOTION DESIGNER</div>
        <div className="font-light hover:text-blue-600 transition-colors duration-300 border-b-1 text-2xl">UI DESIGNER</div>
      </div>
    </div>
  );
};

export default Footer;

