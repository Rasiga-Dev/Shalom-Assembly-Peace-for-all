"use client";

import Hero from "../components/Hero";
import img1 from "../assets/img12.jpg";
import Footer from "../components/Footer";

export default function ContactUs() {
    return (
        <div>

            {/* HERO SECTION */}
            <Hero
                title="Contact Us"
                subtitle="We’re Here to Pray, Support, and Walk With You"
                backgroundImage={img1}
                bibleVerse={`"Call to Me and I will answer you and tell you great and unsearchable things you do not know." – Jeremiah 33:3`}
            />


            <Footer />
        </div>
    );
}
