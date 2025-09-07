import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import LearningSteps from "./components/LearningSteps"; // New component
import WhyChoose from "./components/WhyChoose";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";
import NewsletterSignup from "./components/NewsletterSignup";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative overflow-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="services">
          <Services />
        </section>

        {/* New Mid-section */}
        <section id="learning-steps">
          <LearningSteps />
        </section>

      

        <section id="whychoose">
          <WhyChoose />
        </section>

        <section id="programs">
          <Programs />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <NewsletterSignup />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
