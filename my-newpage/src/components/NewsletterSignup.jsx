import { useState } from "react";
import Container from "./ui/Container";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}!`);
      setEmail("");
    }
  };

  return (
    <section className="py-24 ">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto bg-gradient-to-br from-[#4b426c] to-[#6c5fa3]
 text-white rounded-3xl shadow-lg p-10"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Join Our <span className="text-yellow-300">Learning Community</span>
          </h2>
          <p className="text-white mb-6">
            Stay updated with new programs, tips, and special offers. Sign up for our newsletter!
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-yellow-300 text-[#424769]  px-6 py-3 rounded-xl font-semibold hover:bg-yellow-200 transition"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}
