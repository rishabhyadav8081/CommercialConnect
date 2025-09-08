import React from "react";
import cc from "../assets/commercialconnect.png";

const Home = () => {
  return (
    <div className="flex flex-col lg:flex-row h-auto lg:h-screen p-5 lg:p-10 gap-5">
      {/* Sidebar */}
      <div className="p-5 w-full lg:w-1/4 bg-blue-600 rounded-3xl overflow-auto flex flex-col gap-7 pt-10 text-2xl md:text-4xl lg:text-5xl font-extrabold">
        <img
          className="bg-blue-600 w-40 h-40 lg:w-56 lg:h-56 object-contain"
          src={cc}
          alt="Logo"
        />
        <p className="hover:text-green-400 transition-colors duration-300">
          About
        </p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">
          Events
        </p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">
          Testimonials
        </p>
        <hr />
        <p className="hover:text-green-400 transition-colors duration-300">
          Contacts
        </p>
        <hr />
      </div>

      {/* Main Content */}
      <div className="overflow-y-auto text-black w-full lg:w-3/4 no-scrollbar mt-5 lg:mt-0">
        {/* Welcome Section */}
        <div className="flex flex-col items-start px-5 lg:px-20 border-2 h-auto lg:h-full bg-[#5ee531] rounded-3xl pt-5 lg:pt-10">
          <span className="font-light text-xl md:text-2xl lg:text-3xl pb-5">
            WELCOME TO Commercial Connect
          </span>
          <span>
            <p className="font-medium text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
              Unlock
            </p>
            <p className="font-medium text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
              Possibility
            </p>
            <p className="font-medium text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
              with
            </p>
            <p className="font-medium text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
              No Code
            </p>
          </span>
          <span className="font-light text-md md:text-lg lg:text-xl xl:text-2xl tracking-tight pt-5 max-w-3xl">
            a local hub for creators, entrepreneurs, and curious minds to
            explore, build, and grow without writing a single line of code.
          </span>
        </div>

        {/* Small Cards */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-5 pt-5 lg:pt-10">
          <div className="min-h-[180px] flex-1 text-white bg-blue-600 rounded-3xl p-5">
            <div className="font-medium text-lg md:text-xl">WHAT YOU GET</div>
            <div className="font-extralight text-sm md:text-md pt-3">
              Learn practical skills
            </div>
            <div className="font-extralight text-sm md:text-md pt-3">
              Meet like-minded people
            </div>
          </div>
          <div className="min-h-[180px] flex-1 text-white bg-blue-600 rounded-3xl p-5">
            <div className="font-medium text-lg md:text-xl">WHO CAN JOIN</div>
            <div className="font-extralight text-sm md:text-md pt-3">
              Creators Entrepreneurs
            </div>
          </div>
          <div className="min-h-[180px] flex-1 text-black bg-white rounded-3xl p-5">
            3
          </div>
        </div>

        {/* About Section */}
        <div className="flex flex-col lg:flex-row text-white pt-10 gap-5">
          <div className="lg:w-1/2">
            ABOUT US The No-Code Movement Local & Personal
          </div>
          <div className="lg:w-1/2 text-start lg:text-end">
            No-code tools have opened doors to creators everywhere. But building
            is better together.
          </div>
        </div>

        {/* Values Section */}
        <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div className="flex flex-col items-center h-[300px] bg-white text-black rounded-3xl p-5">
            <img
              src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719ede03173394ad62df_Frame%2016.png"
              alt=""
              className="w-16 h-16 mb-3"
            />
            <div className="text-center">
              Learn by Doing – encourages action, experimentation, and learning
              from practice.
            </div>
          </div>
          <div className="flex flex-col items-center h-[300px] bg-white text-black rounded-3xl p-5">
            <img
              src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719e607124f04c0dea19_Frame%2013.png"
              alt=""
              className="w-16 h-16 mb-3"
            />
            <div className="text-center">
              Sharing Knowledge – learning is better when shared.
            </div>
          </div>
          <div className="flex flex-col items-center h-[300px] bg-white text-black rounded-3xl p-5">
            <img
              src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719ebe5f9b72fe4279bc_Frame%2014.png"
              alt=""
              className="w-16 h-16 mb-3"
            />
            <div className="text-center">
              Build with Others – collaboration drives better results.
            </div>
          </div>
          <div className="flex flex-col items-center h-[300px] bg-white text-black rounded-3xl p-5">
            <img
              src="https://cdn.prod.website-files.com/684933c2f79fbc8094062e06/6864719e7b55dab3114d5ba3_Frame%2015.png"
              alt=""
              className="w-16 h-16 mb-3"
            />
            <div className="text-center">
              Celebrate Progress – growth happens one step at a time.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
