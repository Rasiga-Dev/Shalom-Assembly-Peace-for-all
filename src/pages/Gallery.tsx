"use client";

import Hero from "../components/Hero";
import aboutBg from "../assets/churchBg.jpg";
import Footer from "../components/Footer";
import GalleryPage from "../components/Gallery";

export default function GalleryUs() {
    return (
        <div>

            {/* HERO SECTION */}
            <Hero
                title="Moments of Faith"
                subtitle="Capturing God’s Presence • Celebrating His Goodness"
                backgroundImage={aboutBg}
                bibleVerse={`"Remember the wonderful works He has done, His miracles, and the judgments He pronounced." – 1 Chronicles 16:12`}
            />

            <GalleryPage />
            <Footer />
        </div>
    );
}
