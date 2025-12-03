"use client";

import Hero from "../components/Hero";
import aboutBg from "../assets/churchBg.jpg";
import Footer from "../components/Footer";
import Services from "../components/Services";
import { useNavigate } from "react-router-dom";

export default function ServiceUs() {
  const navigate = useNavigate();

  const goToContact = () => {
    navigate("/contact"); 
  };

  return (
    <div>

      {/* HERO SECTION */}
      <Hero
        title="Our Services"
        subtitle="Worship • Fellowship • Prayer • Teaching"
        backgroundImage={aboutBg}
        bibleVerse={`"Serve the Lord with gladness; come before Him with joyful songs." – Psalm 100:2`}
      />

      <Services />

      {/* GET CONNECTED SECTION */}
      <div className="mt-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white p-12 shadow-xl">
        <div className="text-center">
          <h3 className="text-4xl font-bold mb-3">Get Involved</h3>
          <p className="text-lg opacity-90 max-w-xl mx-auto mb-10">
            Join hands with us as we grow together in faith, serve one another,
            and make a difference in our community.
          </p>
        </div>

        <div className="flex justify-center gap-8 mb-10 flex-wrap">
          <div className="bg-white/20 backdrop-blur-lg px-6 py-4 rounded-xl shadow-lg">
            🌿 <span className="font-semibold">Grow Spiritually</span>
          </div>
          <div className="bg-white/20 backdrop-blur-lg px-6 py-4 rounded-xl shadow-lg">
            🤝 <span className="font-semibold">Serve Together</span>
          </div>
          <div className="bg-white/20 backdrop-blur-lg px-6 py-4 rounded-xl shadow-lg">
            🎵 <span className="font-semibold">Join Ministries</span>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={goToContact}
            className="bg-white text-blue-800 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-100 transition-all"
          >
            Get Connected
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
