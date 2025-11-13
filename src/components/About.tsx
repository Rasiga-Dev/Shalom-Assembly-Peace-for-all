"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";


export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-hidden"
    >
      {/* Subtle background watermark */}
      <div className="absolute inset-0 opacity-5 bg-[url('/cross-pattern.svg')] bg-center bg-no-repeat bg-contain"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-serif font-bold text-gray-800 mb-4"
          >
            About Our Church
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Vision & Mission Split Section */}
        <section className="py-24 bg-gradient-to-b from-blue-50 via-white to-blue-50">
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

        {/* Ministerial Background Section */}
        <div className="grid md:grid-cols-2 gap-10 mb-20 items-center">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-2xl shadow-md"
          >
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4 border-l-4 border-blue-600 pl-3">
              Ministerial Background
            </h3>
            <div className="text-gray-700 leading-relaxed space-y-4">
              <p>
                He holds a <strong>B.Th.</strong> degree from <strong>ABT Bible Institute, Chennai</strong>.
              </p>
              <p>
                He served as a <strong>Street Evangelist</strong> and led <strong>Village Ministry</strong> across India
                from <strong>2010 to 2014</strong>.
              </p>
              <p>
                Since <strong>2014</strong>, he has been ministering full-time, dedicating his life to spreading God’s Word.
              </p>
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <img
              src="https://images.pexels.com/photos/8468089/pexels-photo-8468089.jpeg"
              alt="Ministerial Work"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Trustees & Congregation */}
        <div className="relative mb-24">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 opacity-60 rounded-3xl"></div>

          <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 py-12 px-6 sm:px-10 lg:px-16">
            {/* Trustees Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl shadow-lg border border-blue-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center"
            >
              <h3 className="text-3xl font-serif font-semibold text-blue-800 mb-4">
                Our Trustees
              </h3>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Mr. <strong>M. Shankar Suresh</strong>
                <br />
                Mr. <strong>S. Kalangi Ajaykumar</strong>
              </p>
              <p className="text-gray-500 italic mt-4">
                “Faithfully guiding the church with prayer, unity, and wisdom.”
              </p>
            </motion.div>

            {/* Congregation Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 rounded-2xl shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center ring-2 ring-blue-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-serif font-semibold mb-4">
                Our Congregation
              </h3>
              <div className="w-20 h-1 bg-white mx-auto mb-6 rounded-full"></div>
              <p className="text-blue-100 leading-relaxed text-lg">
                Tamil Families: <strong>27</strong> <br />
                Telugu Families: <strong>14</strong>
              </p>
              <p className="italic mt-4 text-blue-200 text-sm">
                “One family, united in faith and love for Christ.”
              </p>
            </motion.div>
          </div>
        </div>


        {/* Pastor Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="md:flex bg-white rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Left Side */}
          <div className="md:w-1/3 bg-gradient-to-br from-blue-800 to-blue-600 p-10 text-white flex flex-col items-center justify-center">
            <div className="w-32 h-32 bg-white rounded-full overflow-hidden mb-6 shadow-lg">
              <img
                src="/pastor.jpg"
                alt="Pastor"
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold">Pastor</h3>
            <p className="text-blue-100 italic mt-1">J. John Jebaseelan, B.Th</p>
          </div>

          {/* Right Side */}
          <div className="md:w-2/3 p-10">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              About the Leader
            </h3>
            <p className="text-gray-700 mb-5 leading-relaxed">
              Pastor J. John Jebaseelan is a native of Pannavilai, a small
              village in Thoothukudi, Tamil Nadu. He has been serving God for
              more than 20 years and was chosen by God to do His ministry among
              the people of Vijayawada.
            </p>
            <div className="border-l-4 border-blue-600 pl-4 mb-5">
              <p className="text-gray-700 leading-relaxed">
                <strong>Family:</strong>
                <br />
                Wife: Mrs. Leah
                <br />
                Children: One daughter and one son
              </p>
            </div>
            <p className="text-gray-600 italic leading-relaxed">
              With dedication and faith, Pastor Jebaseelan continues to guide
              our community in spiritual growth and service to the Lord.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
