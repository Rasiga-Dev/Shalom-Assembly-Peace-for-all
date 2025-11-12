import { Target, Users, Calendar } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Our Church</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To spread the Word of God to every nook and corner of Vijayawada
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Established</h3>
            <p className="text-gray-600">28th June 2017</p>
            <p className="text-sm text-gray-500 mt-2">
              <strong>Trustees:</strong><br />
              Mr. M. Shankar Suresh<br />
              Mr. S. Kalangi Ajaykumar
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Congregation</h3>
            <p className="text-gray-600">
              Tamil Families: 27<br />
              Telugu Families: 14<br />
              <span className="text-sm italic mt-2 block">One family united in faith</span>
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-16 h-16 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold">Pastor</h3>
                <p className="text-blue-100">J. John Jebaseelan, B.Th</p>
              </div>
            </div>
            <div className="md:w-2/3 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About the Leader</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Pastor J. John Jebaseelan is a native of Pannavilai, a small village in Thoothukudi, Tamil Nadu.
                He has been serving God for more than 20 years and was chosen by God to do His ministry among
                the people of Vijayawada.
              </p>
              <div className="border-l-4 border-blue-600 pl-4 mb-4">
                <p className="text-gray-700">
                  <strong>Family:</strong><br />
                  Wife: Mrs. Leah<br />
                  Children: One daughter and one son
                </p>
              </div>
              <p className="text-gray-600 italic">
                With dedication and faith, Pastor Jebaseelan continues to guide our community in spiritual growth
                and service to the Lord.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
