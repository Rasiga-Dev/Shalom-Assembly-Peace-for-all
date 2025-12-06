"use client";

import Hero from "../components/Hero";
import About from "../components/About";
import aboutBg from "../assets/img7.jpg";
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
      {/* Church History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-gray-800 mb-12">
            Our Journey of Faith
          </h2>

          <div className="space-y-10 border-l-4 border-blue-600 pl-6">
            <div>
              <h3 className="text-2xl font-bold text-blue-800">2017 — The Beginning</h3>
              <p className="text-gray-700 mt-2">
                Shalom Assembly started with a small group of believers committed
                to prayer and worship in Vijayawada, gathering in homes and small halls.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800">2019 — Growing Community</h3>
              <p className="text-gray-700 mt-2">
                The church expanded into a dedicated worship space and began
                Tamil & Telugu bilingual services every week.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800">2022 — Outreach & Missions</h3>
              <p className="text-gray-700 mt-2">
                We began evangelism programs, youth fellowship, and community support
                ministries impacting families across Vijayawada.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800">Today — Standing in His Grace</h3>
              <p className="text-gray-700 mt-2">
                Our church continues to grow spiritually and numerically, raising disciples
                and building families rooted in God's Word.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
