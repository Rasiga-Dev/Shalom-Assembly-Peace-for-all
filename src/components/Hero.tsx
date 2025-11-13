import churchBg from "../assets/church-bg.jpg";
export default function Hero() {
  return (
    <section id="home" className="pt-16">
      {/* Background Image Section */}
      <div
        className="relative h-[600px] bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${churchBg})`,
        }}
      >

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
              Welcome to Shalom Assembly
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-gray-200 font-medium">
              Tamil & Telugu Church - Vijayawada
            </p>
            <p className="text-lg mb-8 text-gray-300 italic max-w-2xl">
              "Worship the LORD in the splendor of his holiness; tremble before him, all the earth." – Psalm 96:9
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() =>
                  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
              >
                View Services
              </button>
              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
