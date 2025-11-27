import Hero from "../components/Hero";
import churchBg from "../assets/churchBg.jpg";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <Hero
        title="Welcome to Shalom Assembly"
        subtitle="Tamil & Telugu Church - Vijayawada"
        bibleVerse={`"Worship the LORD in the splendor of his holiness; tremble before him, all the earth." — Psalm 96:9`}
        backgroundImage={churchBg} />

      {/* WELCOME SECTION */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">
            Welcome to Shalom Assembly
          </h2>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            At Shalom Assembly, we believe in building a church rooted in the deep,
            revealing truth of God’s Word — reflecting the Father’s heart, empowering
            His people, and preparing our community for the hope of Christ’s return.
            Inspired by the heart of global ministries focused on truth and discipleship.
          </p>

          {/* Vision & Mission Split Section */}
          <section className="py-24 bg-gradient-to-b from-blue-50 via-white to-blue-50 mt-16">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="grid md:grid-cols-2 gap-12"
              >
                {/* Mission Card */}
                <div className="bg-white rounded-3xl shadow-lg p-10 text-center border border-blue-100 hover:shadow-2xl transition-all duration-500">
                  <h3 className="text-3xl md:text-4xl font-serif italic text-blue-900 mb-4">
                    Our Mission
                  </h3>
                  <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                  <p className="text-gray-700 text-lg leading-relaxed max-w-md mx-auto">
                    “To spread the Gospel of Christ across Vijayawada through worship,
                    prayer, and community service — empowering lives through faith,
                    compassion, and the power of God's love to transform communities.”
                  </p>
                </div>

                {/* Vision Card */}
                <div className="bg-white rounded-3xl shadow-lg p-10 text-center border border-blue-100 hover:shadow-2xl transition-all duration-500">
                  <h3 className="text-3xl md:text-4xl font-serif italic text-blue-900 mb-4">
                    Our Vision
                  </h3>
                  <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                  <p className="text-gray-700 text-lg leading-relaxed max-w-md mx-auto">
                    “To build and root the church in the revelatory teaching of God's
                    word, revealing the Father's heart and preparing His people for
                    Christ’s return. Empower pastors, leaders, and the next generation
                    to manifest God’s kingdom on earth and provide prophetic guidance
                    to align with God's plan.”
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          <div className="mt-16">
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-10 py-4 bg-blue-900 text-white rounded-lg text-lg font-semibold hover:bg-blue-800 transition shadow-md"
            >
              Get Involved
            </button>
          </div>
        </div>
      </section>

      {/* ================= THREE FEATURES ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 text-center">

          <div>
            <h4 className="text-2xl font-semibold text-blue-900 mb-3">Worship</h4>
            <p className="text-gray-600">
              A heartfelt, presence-driven worship experience where we exalt God
              in spirit and truth.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold text-blue-900 mb-3">Teaching</h4>
            <p className="text-gray-600">
              Deep, revelatory teaching that reveals the Father’s heart and helps
              each believer grow stronger in their walk with Christ.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold text-blue-900 mb-3">Community</h4>
            <p className="text-gray-600">
              A loving church family where discipleship, prayer, and spiritual
              growth happen together.
            </p>
          </div>
        </div>
      </section>

      {/* ================= MINISTRIES SECTION ================= */}
      <section className="py-24 bg-gray-50 w-full">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-blue-900 mb-12">Our Ministries</h2>

          <div className="grid md:grid-cols-3 gap-12">

            <div className="p-8 bg-blue-50 rounded-3xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-900 mb-3">Youth Ministry</h3>
              <p className="text-gray-700">
                Empowering young believers to grow in Christ and discover their calling.
              </p>
            </div>

            <div className="p-8 bg-blue-50 rounded-3xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-900 mb-3">Women’s Fellowship</h3>
              <p className="text-gray-700">
                A strong community of women supporting each other in faith and prayer.
              </p>
            </div>

            <div className="p-8 bg-blue-50 rounded-3xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-900 mb-3">Outreach Ministry</h3>
              <p className="text-gray-700">
                Reaching lives in Vijayawada with love, compassion, and prayer outreach.
              </p>
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
