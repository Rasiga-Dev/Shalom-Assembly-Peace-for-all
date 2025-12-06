"use client";

import { motion } from "framer-motion";
// import { Users } from "lucide-react";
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
        <section className="relative bg-gradient-to-b from-blue-50 via-white to-blue-100 overflow-hidden py-12">
          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 items-stretch">

            {/* LEFT SIDE — Image + Bible Quote */}
            <div
              className="relative bg-cover bg-center h-[380px] lg:h-auto"
              style={{
                backgroundImage: `url(${chruch3})`, // your image
              }}
            >
              {/* Remove blue overlay and replace with soft transparent gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

              <div className="relative h-full flex flex-col justify-center items-center text-center px-6 text-white">
                <blockquote className="text-xl lg:text-2xl font-serif italic leading-relaxed max-w-sm drop-shadow-md">
                  "But as for me and my household, we will serve the Lord."
                </blockquote>
                <p className="mt-3 text-gray-200 text-sm">— Joshua 24:15</p>
              </div>
            </div>

            {/* RIGHT SIDE — Congregation Only */}
            <div className="relative py-10 px-6 sm:px-10 bg-gradient-to-b from-blue-50 via-white to-blue-100 flex flex-col justify-center">
              <div className="relative max-w-2xl mx-auto text-center">

                {/* Congregation Card */}
                <div className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-500">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white text-blue-800 w-14 h-14 rounded-full flex items-center justify-center shadow-md border-4 border-blue-100">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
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
                      “One family, united in faith and love for Christ.”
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
          className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white mt-20"
        >
          {/* TOP BLUE SECTION */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-600 py-12 text-center text-white">
            <div className="mx-auto w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
              <img
                src="/src/assets/Picture2.jpg"
                alt="Pastor John Jebaseelan"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-2xl font-serif font-bold">
              Ps. John Jebaseelan
            </h3>
            <p className="text-blue-100 italic mt-1">
              B.Sc, B.Th, MSW
            </p>
            <p className="text-blue-200 text-sm mt-1">
              Prophetic Preacher of God’s Word
            </p>
          </div>

          {/* BOTTOM WHITE SECTION */}
          <div className="p-10">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              About the Leader
            </h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              God gave an encounter through two visions early in the morning on
              <strong> 26th January 2000</strong>, calling him to be a blessing to
              the nations.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              He completed his theological studies with distinction and served
              in a Christian organization, <strong>India Gospel League</strong>,
              for 12 years. In January 2019, he resigned and stepped fully into
              church ministry.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              He pastors a church in <strong>Vijayawada, Andhra Pradesh</strong>,
              conducting Tamil and Telugu worship services every Sunday with
              more than <strong>120 believers</strong>. Daily intercessory prayer
              meetings are held for the nation from <strong>10:00 AM to 1:30 PM</strong>.
            </p>

            {/* EXPERIENCE */}
            <div className="border-l-4 border-blue-700 pl-4 mb-6">
              <h4 className="font-semibold text-gray-800 mb-2">Experience</h4>
              <ul className="text-gray-700 text-sm leading-relaxed list-disc list-inside">
                <li>B.Th – 3 years</li>
                <li>12 years as State Coordinator (2006–2018)</li>
                <li>5 years as Church Pastor (2019–2024)</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              He travels across India and nations like <strong>Germany, Czech Republic,
                Sri Lanka, and Nepal</strong>, preaching the Gospel, conducting pastors’
              conferences, and training leaders with prophetic direction.
            </p>

            {/* FAMILY */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-800 font-semibold mb-1">Family</p>
              <p className="text-gray-700 text-sm">
                Wife: Mrs. Leah <br />
                Children: Jesleah (Daughter), Judah (Son)
              </p>
            </div>
          </div>
        </motion.div>



      </div>
    </section>
  );
}
