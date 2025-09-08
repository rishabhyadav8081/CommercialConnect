import React from "react";

const Footer2 = () => {
  return (
    <div className="flex flex-col lg:flex-row p-10 gap-10 lg:gap-15">
      {/* Left Box */}
      <div className="w-full lg:w-[520px] h-[250px] md:h-[300px] lg:h-[400px] overflow-auto rounded-4xl bg-[white] p-5 text-black">
        {" "}
      </div>

      {/* Right Section */}
      <div className="flex flex-col md:grid md:grid-cols-2 lg:flex-row gap-7 w-full">
        {/* Two stacked boxes */}
        <div className="h-auto lg:h-[400px] w-full flex flex-col justify-between gap-5 lg:gap-0">
          <div className="h-[120px] md:h-[150px] lg:h-[180px] w-full rounded-4xl text-black p-5 bg-[white]">
            100+ ACTIVE MEMBERS
          </div>
          <div className="h-[120px] md:h-[150px] lg:h-[180px] w-full rounded-4xl text-black p-5 bg-[white]">
            Beginner Pro SKILL LEVELS
          </div>
        </div>

        {/* Blue Box */}
        <div className="h-[200px] md:h-[300px] lg:h-[400px] w-full bg-[blue] rounded-4xl p-5 flex flex-col justify-center lg:justify-start">
          <div className="font-light text-xl tracking-tighter">REAL-TIME DEMOS</div>
          <div className="font-light text-xl tracking-tighter">&</div>
          <div className="font-light text-xl tracking-tighter">CHALLENGE</div>
        </div>

        {/* Green Box */}
        {/* <div className="h-[200px] md:h-[300px] lg:h-[400px] w-full bg-[#07c607] rounded-4xl text-black p-5 flex flex-col justify-end items-end">
          <div className="font-light text-xl tracking-tighter">ACCESS</div>
          <div className="font-light text-xl tracking-tighter">TO</div>
          <div className="font-light text-xl tracking-tighter">EXE-RESOURCES</div>
        </div> */}
      </div>
    </div>
  );
};

export default Footer2;
