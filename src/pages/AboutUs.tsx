"use client";

import Hero from "../components/Hero";
import About from "../components/About"; 
import aboutBg from "../assets/churchBg.jpg";
import Footer from "../components/Footer";

export default function AboutUs() {
  return (
    <div>

      {/* HERO SECTION */}
      <Hero
        title="About Our Church"
        subtitle="Rooted in Christ • Growing in Faith • Serving in Love"
        backgroundImage={aboutBg}
        bibleVerse={`"For where two or three gather in my name, there am I with them." – Matthew 18:20`}
      />
      <About />
      <Footer/>
    </div>
  );
}
