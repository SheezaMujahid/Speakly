import Container from "./ui/Container";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Business Professional",
    feedback:
      "The 1-on-1 sessions really helped me boost my confidence in speaking English for meetings and presentations.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "Student",
    feedback:
      "The Kids Program is fantastic! My child loves the interactive lessons and has improved a lot in a few months.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4,
  },
  {
    name: "Sophia Lee",
    role: "Traveler",
    feedback:
      "Joining the Conversation Club improved my fluency and gave me real confidence to communicate abroad.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#c0b7e6] via-[#bbb2e6] to-white
">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-5xl font-bold text-[#6c5fa3] ">
            What Our <span className="text-[#6c5fa3]">Students Say</span>
          </h2>
          <p className="mt-4 text-yellow-300 ">
            Real feedback from our learners across different programs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl cursor-pointer"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 rounded-full mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-[#6c5fa3]">{t.name}</h3>
              <p className="text-[#6c5fa3] text-sm mb-2">{t.role}</p>
              
              {/* Star Rating */}
              <div className="flex mb-3">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-5 h-5 ${
                      idx < t.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm">{t.feedback}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
