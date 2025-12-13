import React from 'react';
import cottagePrayers from "../assets/Cottage ministry.jpg";

const CottagePrayers = () => {
  return (
    <>
      <img
        src={cottagePrayers}
        className="w-full h-[700px] object-cover"
        alt="Cottage Prayers"
      />

      <h1 className="text-4xl font-bold mb-6 text-center mt-6">
        Cottage Prayers
      </h1>

     <div className="max-w-4xl mx-auto -mt-20 bg-white shadow-xl rounded-2xl p-6 text-center relative z-10">
            <p className="text-lg italic text-gray-700 mb-2">
        Rooted in the words of Jesus, “For where two or three gather in my name,
        there am I with them”, Cottage Prayers focus on intercession,
        Bible sharing, and heartfelt worship. This ministry strengthens spiritual
        relationships, deepens faith, and builds unity among church members.
      </p>
      <p className="font-semibold text-blue-600">— (Matthew 18:20)</p>
      </div>

    </>
  );
};

export default CottagePrayers;
