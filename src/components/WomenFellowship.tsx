import React from 'react';
import womenFellowship from '../assets/Women’s fellowship.jpg';

const WomenFellowship = () => {
  return (
    <>
      <img
        src={womenFellowship}
        className="w-full h-[700px] object-cover"
        alt="Women Fellowship"
      />

      <h1 className="text-4xl font-bold mb-6 text-center mt-6">
        Women Fellowship
      </h1>

        <div className="max-w-4xl mx-auto -mt-20 bg-white shadow-xl rounded-2xl p-6 text-center relative z-10">
            <p className="text-lg italic text-gray-700 mb-2">
        Grounded in God’s promise that “God is within her, she will not fall”, the Women Fellowship focuses on prayer, Bible study, worship,
        and meaningful discussions that strengthen faith and character. Through
        regular meetings and activities, women are inspired to walk confidently
        in God’s purpose for their lives.
      </p>
      <p className="font-semibold text-blue-600">— (Psalm 46:5)</p>
      </div>

      

      
    </>
  );
};

export default WomenFellowship;
