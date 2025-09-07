import Container from "./ui/Container";
import { BookOpen, Globe, Users, Headphones } from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "1-on-1 Tutoring",
    desc: "Personalized lessons designed to fit your pace and goals.",
  },
  {
    icon: Globe,
    title: "Native Teachers",
    desc: "Learn from certified native speakers for authentic fluency.",
  },
  {
    icon: Users,
    title: "Group Classes",
    desc: "Interactive classes with peers to boost confidence & skills.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Get help anytime from our dedicated support team.",
  },
];

export default function Services() {
  return (
    <section className="py-5 ">
      <Container>
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-5xl font-bold text-[#6c5fa3]">
            Our <span className="text-yellow-300">Services</span>
          </h2>
          <p className="mt-4 text-[#6c5fa3]">
            We provide everything you need to master your skills effectively.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-[#4b426c] to-[#6c5fa3]

 p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
            >
              <s.icon className="w-10 h-10 text-yellow-300 mb-6 group-hover:scale-110 transition" />
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-white text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
