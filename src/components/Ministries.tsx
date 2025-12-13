import { Heart, Users, Baby, Sparkles, MapPin, Home } from 'lucide-react';
import { Link } from 'react-router-dom';


export default function Ministries() {
  const ministries = [
    {
      icon: Heart,
      title: 'Prayer Tower Ministry',
      schedule: 'Monday – Saturday, 10.00 a.m – 1.30 p.m',
      verse: 'The prayer of a righteous person is powerful and effective.',
      reference: 'James 5:16',
      color: 'from-red-500 to-pink-500',
       link: '/prayer-tower'
    },
    {
      icon: Users,
      title: 'Women Fellowship',
      schedule: 'Regular meetings',
      verse: 'God is within her, she will not fall; God will help her at break of day.',
      reference: 'Psalm 46:5',
      color: 'from-purple-500 to-pink-500',
      link: '/women-fellowship'
    },
    {
      icon: Baby,
      title: 'Kids Sunday School Ministry',
      schedule: 'Every Sunday',
      verse: 'Let the little children come to me, and do not hinder them, for to such belongs the kingdom of God.',
      reference: 'Luke 18:16',
      color: 'from-yellow-500 to-orange-500',
       link: '/kids-ministry'
    },
    {
      icon: Sparkles,
      title: 'Youth Ministry',
      schedule: 'Saturday 7.00 p.m – 8.00 p.m',
      verse: "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith.",
      reference: '1 Timothy 4:12',
      color: 'from-green-500 to-teal-500',
       link: '/youth-ministry'
    },
    {
      icon: MapPin,
      title: 'Village Ministry',
      schedule: 'Outreach programs',
      verse: 'Go into all the world and preach the gospel to all creation.',
      reference: 'Mark 16:15',
      color: 'from-blue-500 to-cyan-500',
      link: '/village-ministry'
    },
    {
      icon: Home,
      title: 'Cottage Prayers',
      schedule: 'Weekly home-based fellowship and intercession',
      verse: 'For where two or three gather in my name, there am I with them.',
      reference: 'Matthew 18:20',
      color: 'from-indigo-500 to-purple-500',
      link: '/cottage-prayers'
    }

  ];

  return (
    <section id="ministries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Ministries</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We are committed to serving our community through various ministries that strengthen faith and fellowship
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministries.map((ministry, index) => {
            const Icon = ministry.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className={`bg-gradient-to-r ${ministry.color} p-6 text-white`}>
                  <Icon className="w-12 h-12 mb-3" />
                  <h3 className="text-2xl font-bold mb-2">{ministry.title}</h3>
                  <p className="text-sm opacity-90">{ministry.schedule}</p>
                </div>
                <div className="p-6">
                  <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700 mb-2">
                    "{ministry.verse}"
                  </blockquote>
                  <p className="text-sm text-gray-500 font-medium">— {ministry.reference}</p>
                </div>
                <div className="p-6 border-t border-gray-200">
                  <Link to={ministry.link} className="text-blue-600 hover:underline font-semibold">
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>



        <div className="mt-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg shadow-xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Celebrations & Events</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <p className="font-semibold text-lg">Semi-Christmas Celebrations</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <p className="font-semibold text-lg">Church Anniversary</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <p className="font-semibold text-lg">Republic Day</p>
              <p className="text-sm mt-2 opacity-90">Pray for our Nation</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <p className="font-semibold text-lg">Birthday Celebrations</p>
            </div>
          </div>
          <div className="mt-8 p-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
            <p className="text-sm italic mb-2">
              "I urge, then, first of all, that petitions, prayers, intercession and thanksgiving be made for all people—for kings and all those in authority, that we may live peaceful and quiet lives in all godliness and dignity."
            </p>
            <p className="text-sm font-medium">— 1 Timothy 2:1-2</p>
          </div>
        </div>
      </div>
    </section>
  );
}
