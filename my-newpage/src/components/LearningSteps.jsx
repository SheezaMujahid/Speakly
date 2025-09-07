import React from "react";

const languages = [
  { name: "English", color: "bg-blue-400" },
  { name: "Spanish", color: "bg-red-300" },
  { name: "French", color: "bg-pink-300" },
  { name: "German", color: "bg-yellow-400" },
  { name: "Japanese", color: "bg-sky-300" },
];

export default function TopLanguages() {
  return (
    <section id="top-languages" className="relative py-24  overflow-hidden">
      {/* Floating decorative blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-62 bg-yellow-300 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-32 right-0 w-96 h-96 bg-purple-300 rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-10 w-54 h-54 bg-blue-200 rounded-full opacity-15 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <p className="text-yellow-400 font-semibold text-3xl mb-2">Our Popular Courses</p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#6c5fa3] mb-12">
          Top Languages to Learn
        </h2>

        {/* Circular Language Badges */}
        <div className="flex flex-wrap justify-center gap-8">
          {languages.map((lang, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center w-32 h-32 rounded-full shadow-lg ${lang.color} text-white cursor-pointer transform hover:scale-105 transition`}
            >
              <span className="text-lg font-bold">{lang.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
