// import churchBg from "../assets/churchBg.jpg"; 

// export default function Hero() {
//   return (
//     <section id="home" className="pt-16">
//       {/* Background Image Section */}
//       <div
//         className="relative h-[600px] bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${churchBg})`,
//         }}
//       >
//         {/* Light overlay */}
//         {/* <div className="absolute inset-0 bg-black/20"></div> */}

//         {/* Content container */}
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
//           <div className="text-white max-w-3xl">
//             {/* Heading */}
//             <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight drop-shadow-lg text-white">
//               Welcome to Shalom Assembly
//             </h1>

//             {/* Subheading */}
//             <p className="text-xl md:text-2xl mb-10 text-white drop-shadow">
//               Tamil & Telugu Church - Vijayawada
//             </p>

//             {/* Verse (moved down slightly) */}
//             <div className="mt-40">
//               <p className="text-lg mb-10 italic text-white drop-shadow-md">
//                 "Worship the LORD in the splendor of his holiness; tremble before him, all the earth." <br /> — Psalm 96:9
//               </p>

//               {/* Buttons (moved slightly down) */}
//               <div className="flex flex-col sm:flex-row gap-4 mt-6">
//                 <button
//                   onClick={() =>
//                     document
//                       .getElementById("services")
//                       ?.scrollIntoView({ behavior: "smooth" })
//                   }
//                   className="px-8 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
//                 >
//                   View Services
//                 </button>

//                 <button
//                   onClick={() =>
//                     document
//                       .getElementById("contact")
//                       ?.scrollIntoView({ behavior: "smooth" })
//                   }
//                   className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
//                 >
//                   Contact Us
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  bibleVerse: string;
}

export default function Hero({ backgroundImage, title, subtitle, bibleVerse }: HeroProps) {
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
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
                >
                  <a href="/contact">Contact Us</a>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
