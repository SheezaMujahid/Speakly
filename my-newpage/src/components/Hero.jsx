import React from "react";
import heropic from "../assets/heropic.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-10 md:pt-24 overflow-hidden bg-gradient-to-br from-[#4b426c] to-[#6c5fa3]">
      {/* Decorative floating blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-pink-300 rounded-full opacity-20 animate-pulse mix-blend-multiply"></div>
      <div className="absolute top-10 left-1/2 w-56 h-56 bg-purple-400 rounded-full opacity-20 animate-pulse mix-blend-multiply transform -translate-x-1/2"></div>
      <div className="absolute top-36 right-0 w-96 h-96 bg-white rounded-full opacity-10 animate-pulse mix-blend-screen"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-pink-300 rounded-full opacity-15 animate-pulse mix-blend-multiply"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-300 rounded-full opacity-20 animate-pulse mix-blend-screen"></div>
      <div className="absolute top-1/3 left-10 w-28 h-28 bg-green-300 rounded-full opacity-25 animate-pulse mix-blend-multiply"></div>
      <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-indigo-400 rounded-full opacity-15 animate-pulse mix-blend-screen"></div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 items-center px-4 h-full relative z-10">
       
       <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-lg max-w-3xl mx-auto">
  <p className="text-white text-md font-semibold mb-2">
    No 1 platform for learning
  </p>
  <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-300 leading-tight drop-shadow-lg">
    The Best Partner to Reach Fluency - Learn Languages Effectively
  </h1>
  <p className="mt-4 text-gray-200 text-lg drop-shadow-sm">
    An e-learning platform enabling two-way interaction between students
    and teachers. Learn anywhere, anytime.
  </p>

  <div className="mt-6 flex flex-wrap gap-4">
    <button className="bg-gradient-to-r from-yellow-300 to-yellow-100 text-slate-900 font-semibold text-lg px-6 py-3 rounded-xl shadow-lg hover:from-yellow-500 hover:to-yellow-600 hover:shadow-xl transition">
      Log In
    </button>
    <button className="border border-white text-white font-semibold text-lg px-6 py-3 rounded-xl hover:bg-white hover:text-[#424769] hover:shadow-md transition">
      Trial Class
    </button>
  </div>
</div>


        {/* Hero Image */}
        <div className="relative flex justify-center md:justify-end">
          <img
            src={heropic}
            alt="Hero"
            className="max-w-sm md:max-w-md lg:max-w-lg relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
