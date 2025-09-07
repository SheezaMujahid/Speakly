import Container from "./ui/Container";
import { motion } from "framer-motion";

const programs = [
  {
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800",
    title: "Business English",
    desc: "Learn English tailored for the workplace and global business.",
  },
  {
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
    title: "Kids Program",
    desc: "Fun and interactive lessons for children of all ages.",
  },
  {
    img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Test Preparation",
    desc: "Get ready for IELTS, TOEFL, and more with expert coaching.",
  },
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
    title: "Conversation Club",
    desc: "Improve fluency and confidence with guided speaking sessions.",
  },
];

export default function OtherPrograms() {
  return (
    <section className="py-10 ">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#6c5fa3] mb-4">
            Other <span className="text-yellow-300">Programs</span>
          </h2>
          <p className="mt-2 text-[#6c5fa3] text-lg">
            Choose from a variety of specialized courses designed for your goals.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(0,0,0,0.2)" }}
              className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#9c94bf] via-slate-50 to-[#9c94bf] shadow-md cursor-pointer transition"
            >
              <img
                src={p.img}
                alt={p.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{p.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm">{p.desc}</p>
                </div>
                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
