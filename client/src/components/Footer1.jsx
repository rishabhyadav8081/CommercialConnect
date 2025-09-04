import React from "react";

const Footer1 = () => {
  return (
    <div className="flex flex-col md:flex-row p-10 gap-10 md:gap-15">
      {/* Green Box */}
      <div className="flex flex-col items-center justify-center w-full md:w-[540px] h-[300px] md:h-[400px] overflow-auto rounded-4xl bg-[#07c607] text-black text-center hover:bg-white transition-colors duration-300">
        <div className="text-3xl md:text-5xl font-medium text-blue-700 tracking-tighter">
          JOIN THE
        </div>
        <div className="text-3xl md:text-5xl font-medium text-blue-700 tracking-tighter">
          MOVEMENT
        </div>
        <div className="text-xl md:text-3xl font-medium tracking-tighter pt-5">
          IT'S FREE TO START!
        </div>
      </div>

      {/* Image Box */}
      <img
        className="h-[300px] md:h-[400px] w-full md:w-full flex flex-col justify-between overflow-auto rounded-4xl bg-[white] text-black p-5"
        alt="Footer visual"
      />
    </div>
  );
};

export default Footer1;
