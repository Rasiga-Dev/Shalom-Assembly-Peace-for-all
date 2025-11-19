"use client";

import Hero from "../components/Hero";
import aboutBg from "../assets/churchBg.jpg";
import Footer from "../components/Footer";
import Ministries from "../components/Ministries";

export default function ServiceUs() {
  return (
    <div>

      {/* HERO SECTION */}
      <Hero
        title="Our Services"
        subtitle="Worship • Fellowship • Prayer • Teaching"
        backgroundImage={aboutBg}
        bibleVerse={`"Serve the Lord with gladness; come before Him with joyful songs." – Psalm 100:2`}
      />
      <Ministries/>
      <Footer/>
    </div>
  );
}
