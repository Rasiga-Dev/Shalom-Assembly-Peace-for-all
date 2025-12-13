import React from 'react';
import kids from '../assets/kids.jpg';

const KidsMinistry = () => {
  return (
    <>
      <img
        src={kids}
        className="w-full h-[700px] object-cover"
        alt="Kids Sunday School Ministry"
      />

      <h1 className="text-4xl font-bold mb-6 text-center mt-6">
        Kids Sunday School Ministry
      </h1>

 <div className="max-w-4xl mx-auto -mt-20 bg-white shadow-xl rounded-2xl p-6 text-center relative z-10">
            <p className="text-lg italic text-gray-700 mb-2">
         Based on Jesus’ words, “Let the little children come to me, and do not
        hinder them, for to such belongs the kingdom of God”, the
        Kids Ministry focuses on Bible stories, worship songs, activities, and
        interactive lessons that make learning about God enjoyable and
        memorable.
      </p>
      <p className="font-semibold text-blue-600">— (Luke 18:16)</p>
      </div>
     

      
    </>
  );
};

export default KidsMinistry;
