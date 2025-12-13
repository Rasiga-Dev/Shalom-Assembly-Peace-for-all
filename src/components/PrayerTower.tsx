"use client";
import prayerTower from "../assets/Prayer tower ministry.jpg";

export default function PrayerTower() {
  return (
    <>
      <img src={prayerTower} className="w-full h-[700px]"/>
       <h1 className="text-4xl font-bold mb-6 text-center mt-5">Prayer Tower Ministry</h1>
        <div className="max-w-4xl mx-auto -mt-20 bg-white shadow-xl rounded-2xl p-6 text-center relative z-10">
            <p className="text-lg italic text-gray-700 mb-2">
        Rooted in the biblical principle that "The prayer of a righteous person is
            powerful and effective", the Prayer Tower Ministry encourages
            believers to engage in fervent prayer for personal needs, the church, and
            the wider community. It serves as a spiritual haven where faith is
            strengthened, and lives are transformed through the power of prayer.
      </p>
      <p className="font-semibold text-blue-600">— (James 5:16)</p>
      </div>
       
        

    </>
  );
}
