import React from "react";
import cc from '../assets/commercialconnect.png'
const Home = () => {
  return (
    <div className="flex flex-col md:flex-row h-auto md:h-screen p-5 md:p-10 gap-5">
      {/* Sidebar */}
      <div className="p-5 w-full md:w-3/10 bg-[blue] rounded-4xl overflow-auto flex flex-col gap-7 pt-10 md:pt-10 text-3xl md:text-5xl font-extrabold">
      <img className="bg-[" src={cc}></img>
        <p className="hover:text-green-400 transition-colors duration-300">About</p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">Events</p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">Testimonials</p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">Contacts</p>
        <hr />
      </div>

      {/* Main Content */}
      <div className="overflow-y-auto text-black w-full md:w-7/10 no-scrollbar scrollbar-hide mt-5 md:mt-0">
        {/* Welcome Section */}
        <div className="flex flex-col items-start px-5 md:px-50 border-2 h-auto md:h-full bg-[#5ee531] rounded-4xl pt-5 md:pt-10">
          <span className="font-light text-2xl md:text-3xl pb-5">
            WELCOME TO Commercial Connect
          </span>
          <span>
            <p className="font-medium text-5xl md:text-9xl">Unlock</p>
            <p className="font-medium text-5xl md:text-9xl">Possibility</p>
            <p className="font-medium text-5xl md:text-9xl">with</p>
            <p className="font-medium text-5xl md:text-9xl">No Code</p>
          </span>
          <span className="font-light text-lg md:text-2xl tracking-tighter pt-5">
            a localhub for creators, entrepreneurs, and curious minds to explore,
            build, and grow without writing a single line of code.
          </span>
        </div>

        {/* Small Cards */}
        <div className="flex flex-col sm:flex-row gap-5 md:gap-25 pt-5 md:pt-10">
          <div className="h-[180px] w-full sm:w-[250px] text-white bg-[blue] rounded-4xl p-5">
            <div className="font-medium text-xl">WHAT YOU GET</div>
            <div className="font-extralight text-md pt-3">Learn practical skill</div>
            <div className="font-extralight text-md pt-3">Meet like-minded people</div>
          </div>
          <div className="h-[180px] w-full sm:w-[250px] text-white bg-[blue] rounded-4xl p-5">
            <div className="font-medium text-xl">WHO CAN JOIN</div>
            <div className="font-extralight text-md pt-3">Creators Entrepreneurs</div>
          </div>
          <div className="h-[180px] w-full sm:w-[250px] text-white bg-[white] rounded-4xl p-5">
            3
          </div>
        </div>

        {/* About Section */}
        <div className="flex flex-col md:flex-row text-white pt-10 md:pt-15 gap-5">
          <div className="">
            ABOUT US The No-Code Movement Local & Personal
          </div>
          <div className="text-start md:text-end">
            No-code tools have opened doors to creators everywhere. But building is better together.
          </div>
        </div>

        {/* Values Section */}
        <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
        
          <div className=" flex flex-col items-center h-[300px] bg-[white] text-black rounded-4xl text-end pr-5  pt-5">
          <img src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719ede03173394ad62df_Frame%2016.png" alt="" />
            <div>Learn by Doing This value encourages action, experimentation, and learning from real-world practice rather than relying solely on theory.</div>
          </div>
          <div className="flex flex-col items-center  h-[300px] bg-[white] text-black rounded-4xl text-end pr-5 pl-10 pt-5">
          <img src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719e607124f04c0dea19_Frame%2013.png" alt="" />
            Sharing Knowledge This value encourages action, experimentation, and learning from real-world practice rather than relying solely on theory.
          </div>
          <div className="flex flex-col items-center h-[300px] bg-[white] text-black rounded-4xl text-end pr-5 pl-10 pt-5">
          <img src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719ebe5f9b72fe4279bc_Frame%2014.png" alt="" />
            Build with Others This value encourages action, experimentation, and learning from real-world practice rather than relying solely on theory.
          </div>
          <div className="flex flex-col items-center h-[300px] bg-[white] text-black rounded-4xl text-end pr-5 pl-10 pt-5">
          <img src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719e7b55dab3114d5ba3_Frame%2015.png" alt="" />
            Celebrate progress This value encourages action, experimentation, and learning from real-world practice rather than relying solely on theory.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
