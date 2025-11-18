"use client";

import { motion } from "framer-motion";
import chruch3 from "../assets/chruch3.jpg";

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

        {/* Vision & Mission */}
        <section className="py-24 bg-gradient-to-b from-blue-50 via-white to-blue-50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="grid md:grid-cols-2 gap-12"
            >
              {/* Mission */}
              <div className="bg-white rounded-3xl shadow-lg p-10 text-center border border-blue-100 hover:shadow-2xl transition-all duration-500">
                <h3 className="text-3xl md:text-4xl font-serif italic text-blue-900 mb-4">
                  Our Mission
                </h3>
                <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-gray-700 text-lg leading-relaxed max-w-md mx-auto">
                  “To spread the Gospel of Christ across Vijayawada through worship,
                  prayer, and community service—empowering lives through faith and
                  compassion.”
                </p>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-3xl shadow-lg p-10 text-center border border-blue-100 hover:shadow-2xl transition-all duration-500">
                <h3 className="text-3xl md:text-4xl font-serif italic text-blue-900 mb-4">
                  Our Vision
                </h3>
                <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-gray-700 text-lg leading-relaxed max-w-md mx-auto">
                  “To build a Christ-centered church rooted in the Word, equipping
                  believers, raising leaders, and preparing the next generation for
                  God’s kingdom.”
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EXTRA CONTENT SECTION */}
        <section className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-6">
              Our Core Values
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-10"></div>

            <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-12">
              Our church stands on strong biblical principles that shape who we
              are and how we serve. These values define our culture and reflect
              Christ’s heart in everything we do.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-md border hover:shadow-xl transition-all">
                <h3 className="text-2xl font-serif font-semibold text-blue-800 mb-3">
                  Faith
                </h3>
                <p className="text-gray-600">
                  We trust in God completely, believing His Word and His promises.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-md border hover:shadow-xl transition-all">
                <h3 className="text-2xl font-serif font-semibold text-blue-800 mb-3">
                  Worship
                </h3>
                <p className="text-gray-600">
                  We live a lifestyle of worship, honoring God in every season.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-md border hover:shadow-xl transition-all">
                <h3 className="text-2xl font-serif font-semibold text-blue-800 mb-3">
                  Community
                </h3>
                <p className="text-gray-600">
                  We love, support, and grow together as one family in Christ.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Ministerial Background */}
        <div className="grid md:grid-cols-2 gap-10 mb-20 items-center">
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
                He holds a <strong>B.Th.</strong> degree from{" "}
                <strong>ABT Bible Institute, Chennai</strong>.
              </p>
              <p>
                He served as a <strong>Street Evangelist</strong> and led{" "}
                <strong>Village Ministry</strong> across India between 2010 and 2014.
              </p>
              <p>
                Since 2014, he has continued ministering full-time, dedicating his
                life to spreading God’s Word.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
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
        <section className="relative bg-gradient-to-b from-blue-50 via-white to-blue-100 overflow-hidden py-12">
          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 items-stretch">

            {/* Left Image + Quote */}
            <div
              className="relative bg-cover bg-center h-[380px] lg:h-auto"
              style={{ backgroundImage: `url(${chruch3})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

              <div className="relative h-full flex flex-col justify-center items-center text-center px-6 text-white">
                <blockquote className="text-xl lg:text-2xl font-serif italic leading-relaxed max-w-sm drop-shadow-md">
                  "But as for me and my household, we will serve the Lord."
                </blockquote>
                <p className="mt-3 text-gray-200 text-sm">— Joshua 24:15</p>
              </div>
            </div>

            {/* Church Family Section */}
            <div className="relative py-10 px-6 sm:px-10 bg-gradient-to-b from-blue-50 via-white to-blue-100 flex flex-col justify-center">
              <div className="relative max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-serif font-bold text-blue-900 mb-4">
                  Our Church Family
                </h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto mb-8 rounded-full"></div>

                {/* Trustees */}
                <div className="relative bg-white rounded-2xl shadow-md p-6 mb-8 border border-blue-100 hover:shadow-xl transition-all duration-500">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-md border-4 border-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                        d="M17 20h5v-2a3 3 0 00-3-3h-2m-4 5v-2a3 3 0 013-3h2m-6 5h-4v-2a3 3 0 013-3h2m-6 5H3v-2a3 3 0 013-3h2m3-4a3 3 0 100-6 3 3 0 000 6zm9 0a3 3 0 100-6 3 3 0 000 6z"
                      />
                    </svg>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-2xl font-serif font-semibold text-blue-800 mb-3">
                      Our Trustees
                    </h3>
                    <p className="text-gray-700 text-base mb-1">
                      <strong>Mr. M. Shankar Suresh</strong>
                    </p>
                    <p className="text-gray-700 text-base mb-3">
                      <strong>Mr. S. Kalangi Ajaykumar</strong>
                    </p>
                    <p className="italic text-gray-500 text-sm">
                      “Faithfully guiding the church with unity and wisdom.”
                    </p>
                  </div>
                </div>

                {/* Congregation */}
                <div className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-500">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white text-blue-800 w-14 h-14 rounded-full flex items-center justify-center shadow-md border-4 border-blue-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                        d="M17 20h5v-2a3 3 0 00-3-3h-2m-4 5v-2a3 3 0 013-3h2m-6 5h-4v-2a3 3 0 013-3h2m-6 5H3v-2a3 3 0 013-3h2m3-4a3 3 0 100-6 3 3 0 000 6zm9 0a3 3 0 100-6 3 3 0 000 6z"
                      />
                    </svg>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-2xl font-serif font-semibold mb-3">
                      Our Congregation
                    </h3>
                    <p className="text-blue-100 text-base mb-1">
                      Tamil Families: <strong>27</strong>
                    </p>
                    <p className="text-blue-100 text-base">
                      Telugu Families: <strong>14</strong>
                    </p>
                    <p className="italic text-blue-200 mt-3 text-sm">
                      “One family, united in Christ.”
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Pastor Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="md:flex bg-white rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Left */}
          <div className="md:w-1/3 bg-gradient-to-br from-blue-800 to-blue-600 p-10 text-white flex flex-col items-center justify-center">
            <div className="w-32 h-32 bg-white rounded-full overflow-hidden mb-6 shadow-lg">
              <img src="/pastor.jpg" alt="Pastor" className="object-cover w-full h-full" />
            </div>
            <h3 className="text-2xl font-serif font-bold">Pastor</h3>
            <p className="text-blue-100 italic mt-1">J. John Jebaseelan, B.Th</p>
          </div>

          {/* Right */}
          <div className="md:w-2/3 p-10">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              About the Leader
            </h3>
            <p className="text-gray-700 mb-5 leading-relaxed">
              Pastor J. John Jebaseelan is a native of Pannavilai, a small village
              in Thoothukudi, Tamil Nadu. He has been serving God for more than
              20 years and was chosen to minister to the people of Vijayawada.
            </p>
            <div className="border-l-4 border-blue-600 pl-4 mb-5">
              <p className="text-gray-700 leading-relaxed">
                <strong>Family:</strong>
                <br />Wife: Mrs. Leah<br />
                Children: One daughter & one son
              </p>
            </div>
            <p className="text-gray-600 italic leading-relaxed">
              With dedication and grace, Pastor Jebaseelan continues to guide our
              church in spiritual growth and service to the Lord.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
