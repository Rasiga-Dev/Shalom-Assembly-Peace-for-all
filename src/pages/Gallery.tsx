// "use client";

// import Hero from "../components/Hero";
// import aboutBg from "../assets/img8.jpg";
// import Footer from "../components/Footer";
// import GalleryPage from "../components/Gallery";

// export default function GalleryUs() {
//     return (
//         <div>

//             {/* HERO SECTION */}
//             <Hero
//                 title="Moments of Faith"
//                 subtitle="Capturing God’s Presence • Celebrating His Goodness"
//                 backgroundImage={aboutBg}
//                 bibleVerse={`"Remember the wonderful works He has done, His miracles, and the judgments He pronounced." – 1 Chronicles 16:12`}
//             />

//             <GalleryPage />
//             <Footer />
//         </div>
//     );
// }



"use client";

import Hero from "../components/Hero";
import Footer from "../components/Footer";
import GalleryPage from "../components/Gallery";
import img1 from "../assets/ministry.jpg";
import img2 from "../assets/baptism.jpg";
import img3 from "../assets/celebration.jpg";

export default function GalleryUs() {
    return (
        <div>

             <Hero
                title="Moments of Faith"
                subtitle="Capturing God’s Presence • Celebrating His Goodness"
                backgroundImage=""
                bibleVerse={`"Remember the wonderful works He has done, His miracles, and the judgments He pronounced." – 1 Chronicles 16:12`}
            /> 


            {/* GALLERY GRID */}
            <GalleryPage />

            {/* CONTENT SECTION */}
            <div className="max-w-6xl mx-auto py-16 px-6 space-y-20">

                {/* BLOCK 1 – Ministry */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <img
                        src={img1}
                        alt="Ministry"
                        className="rounded-xl shadow-xl w-full object-cover"
                    />

                    {/* Content Box with Left Border */}
                    <div className="bg-white shadow-xl rounded-xl p-8 border-l-4 border-blue-600">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">
                            Ministry in Action
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Our ministry thrives through dedicated service, compassion, and unwavering faith.
                            Every outreach, teaching session, and prayer meeting reflects God’s love in action.
                            We aim to touch hearts, transform lives, and bring hope to the community.
                            Through these acts, His presence is felt in every life we encounter.
                        </p>
                    </div>
                </div>

                {/* BLOCK 2 – Baptism */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Content Box */}
                    <div className="bg-white shadow-xl rounded-xl p-8 border-l-4 border-blue-600">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">
                            Baptism 
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Baptism is a sacred milestone, marking a new beginning in faith.
                            Each ceremony celebrates the commitment to walk in God’s path and embrace His grace.
                            We rejoice together as a church family, witnessing the joy and spiritual growth of each individual.
                            These moments are a testament to God’s transformative power and love.
                        </p>
                    </div>

                    <img
                        src={img2}
                        alt="Baptism"
                        className="rounded-xl shadow-xl w-full object-cover"
                    />
                </div>

                {/* BLOCK 3 – Celebration */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <img
                        src={img3}
                        alt="Celebration"
                        className="rounded-xl shadow-xl w-full object-cover"
                    />

                    {/* Content Box */}
                    <div className="bg-white shadow-xl rounded-xl p-8 border-l-4 border-blue-600">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">
                            Moments of Celebration
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            From church festivals to special events, we come together in gratitude and joy.
                            Every celebration reflects the unity, love, and blessings within our church family.
                            These occasions strengthen our bonds and inspire us to serve with a joyful heart.
                            Through shared laughter and worship, we honor God’s goodness in every moment.
                        </p>
                    </div>
                </div>

            </div>


            <Footer />
        </div>
    );
}