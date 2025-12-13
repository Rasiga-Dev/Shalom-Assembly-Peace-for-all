import React from 'react';
import youth from '../assets/youth.jpg';

const YouthMinistry = () => {
  return (
    <>
      <img
        src={youth}
        className="w-full h-[700px] object-cover"
        alt="Youth Ministry"
      />

      <h1 className="text-4xl font-bold mb-6 text-center mt-6">
        Youth Ministry
      </h1>

     <div className="max-w-4xl mx-auto -mt-20 bg-white shadow-xl rounded-2xl p-6 text-center relative z-10">
            <p className="text-lg italic text-gray-700 mb-2">
          Inspired by the scripture, “Don’t let anyone look down on you because
        you are young, but set an example for the believers in speech, in
        conduct, in love, in faith”, the Youth Ministry focuses
        on worship, Bible teaching, prayer, and interactive discussions that are
        relevant to today’s generation.
      </p>
      <p className="font-semibold text-blue-600">— (1 Timothy 4:12)</p>
      </div>

      

    
    </>
  );
};

export default YouthMinistry;
