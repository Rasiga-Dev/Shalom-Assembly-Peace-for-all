import { Calendar, Clock, Wifi, Flame } from 'lucide-react';
import infantdedication from '../assets/infant dedication.jpeg';
import baptismservice from '../assets/baptism service.jpeg';
import servicemissionary from '../assets/service missionary.jpeg';

export default function Services() {
  const generalServices = [
    { day: '1st Day of Month', time: '6.00 a.m – 7.00 a.m', service: 'Monthly Promise (Online)', online: true },
    { day: 'Sunday', time: '10.00 a.m – 12.30 p.m', service: 'Tamil Service & Sunday School', online: false },
    { day: 'Sunday', time: '6.00 p.m – 8.00 p.m', service: 'Telugu Service', online: false },
    { day: 'Mon – Sat', time: '10.00 a.m – 1.30 p.m', service: 'Prayer Tower Ministry', online: false },
    { day: 'Tuesday', time: '7.00 p.m – 9.00 p.m', service: 'Deliverance & Healing Ministry ', online: false },
    { day: 'Wednesday', time: '8.00 p.m – 9.00 p.m', service: 'Learning Together Hour (Online)', online: true },
    { day: 'Thursday', time: '10.00 a.m – 1.30 p.m', service: 'Fasting Prayer', online: false },
    { day: 'Saturday', time: '7.00 p.m – 8.00 p.m', service: 'Youth Ministry', online: false },
  ];

  const specialServices = [
    { title: '1st Sunday', description: 'Mission Sunday Service - Congregation brings offerings for auction. Funds support 3 Missionaries' },
    { title: '3rd Sunday', description: 'Holy Communion Service' },
    { title: 'Last Friday', description: 'Night Prayer' },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Calendar className="w-8 h-8 text-blue-600 mr-3" />
            <h3 className="text-3xl font-bold text-gray-900">General Services</h3>
          </div>
          <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Day</th>
                    <th className="px-6 py-4 text-left font-semibold">Time</th>
                    <th className="px-6 py-4 text-left font-semibold">Service</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {generalServices.map((service, index) => (
                    <tr key={index} className="hover:bg-gray-100 transition">
                      <td className="px-6 py-4 text-gray-900 font-medium">{service.day}</td>
                      <td className="px-6 py-4 text-gray-700">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-blue-600" />
                          {service.time}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        <div className="flex items-center">
                          {service.online && <Wifi className="w-4 h-4 mr-2 text-green-600" />}
                          {service.service}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center mb-8">
            <Flame className="w-8 h-8 text-blue-600 mr-3" />
            <h3 className="text-3xl font-bold text-gray-900">Special Services</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {specialServices.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-lg border border-blue-200">
                <h4 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h4>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-xl p-8 text-white">
          <h3 className="text-3xl font-bold mb-6 text-center">Other Services</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
              <img
                src={infantdedication}
                alt="Infant Dedication Service"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="text-lg font-medium text-blue-800">Infant Dedication Service</span>
            </div>

            <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
              <img
                src={baptismservice}
                alt="Baptism Service"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="text-lg font-medium text-blue-800">Baptism Service</span>
            </div>

            <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
              <img
                src={servicemissionary}
                alt="Missionary Dedication Service"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="text-lg font-medium text-blue-800">
                Missionary Dedication Service (Supporting 4 Missionaries)
              </span>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
