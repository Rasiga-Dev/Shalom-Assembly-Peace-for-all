"use client";

import Hero from "../components/Hero";
import aboutBg from "../assets/churchBg.jpg";
import Footer from "../components/Footer";
import Ministries from "../components/Ministries";

export default function Ministry() {
  return (
    <div>

      {/* HERO SECTION */}
      <Hero
        title="Our Ministries"
        subtitle="Serving with Purpose • Growing in Faith • Reaching Lives"
        backgroundImage={aboutBg}
        bibleVerse={`"For even the Son of Man did not come to be served, but to serve, and to give His life as a ransom for many." – Mark 10:45`}
      />

      <Ministries />
      <Footer />
    </div>
  );
}
