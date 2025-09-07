import Container from "./ui/Container";
import { BookOpen, Globe, Users, Headphones } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Fast Learning",
    desc: "Interactive lessons designed to accelerate your skills.",
  },
  {
    icon: Globe,
    title: "Native Teachers",
    desc: "Learn from certified native speakers anytime, anywhere.",
  },
  {
    icon: Users,
    title: "Community Support",
    desc: "Join a vibrant learning community to stay motivated.",
  },
  {
    icon: Headphones,
    title: "24/7 Assistance",
    desc: "Get help whenever you need from our support team.",
  },
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#4b426c] to-[#6c5fa3]
 ">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-yellow-300 md:text-5xl">
            Why <span className="text-ndigo-600">Choose Us</span>
          </h2>
          <p className="mt-4 text-white text-lg">
            We provide the tools and support you need to achieve fluency quickly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center space-y-4 transition-transform transform hover:scale-105 "
            >
              <div className="bg-white text-[#6c5fa3] p-6 rounded-full text-4xl">
                <f.icon className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-yellow-300">{f.title}</h3>
              <p className="text-gray-200">{f.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
