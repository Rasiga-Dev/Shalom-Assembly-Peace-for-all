import { useNavigate } from "react-router-dom";

interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  bibleVerse: string;
}

export default function Hero({ backgroundImage, title, subtitle, bibleVerse }: HeroProps) {
  const navigate = useNavigate();

  return (
    <section id="home" className="pt-16">
      <div
        className="relative h-[600px] bg-blue-900"
      // style={{
      //   backgroundImage: `url(${backgroundImage})`,
      // }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-3xl">

            {/* Dynamic Title */}
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight drop-shadow-lg">
              {title}
            </h1>

            {/* Dynamic Subtitle */}
            <p className="text-xl md:text-2xl mb-10 drop-shadow">
              {subtitle}
            </p>

            <div className="mt-40">
              {/* Dynamic Bible Verse */}
              <p className="text-lg mb-10 italic drop-shadow-md">
                {bibleVerse}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  onClick={() =>
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-8 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
                >
                  View Services
                </button>

                <button
                  onClick={() => navigate("/contact")}
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
                >
                  Contact Us
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
