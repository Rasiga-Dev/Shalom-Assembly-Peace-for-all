// import { Camera } from 'lucide-react';

// export default function Gallery() {
//   const images = [
//     {
//       url: 'https://images.pexels.com/photos/2402926/pexels-photo-2402926.jpeg',
//       alt: 'Church worship gathering',
//       title: 'Worship Service'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3680316/pexels-photo-3680316.jpeg',
//       alt: 'Bible study and prayer',
//       title: 'Bible Study'
//     },
//     {
//       url: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg',
//       alt: 'Youth ministry gathering',
//       title: 'Youth Fellowship'
//     },
//     {
//       url: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg',
//       alt: 'Community prayer meeting',
//       title: 'Prayer Meeting'
//     },
//     {
//       url: 'https://images.pexels.com/photos/8468089/pexels-photo-8468089.jpeg',
//       alt: 'Children Sunday school',
//       title: 'Sunday School'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3616843/pexels-photo-3616843.jpeg',
//       alt: 'Church community gathering',
//       title: 'Community Fellowship'
//     },
//     {
//       url: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg',
//       alt: 'Praise and worship',
//       title: 'Praise & Worship'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
//       alt: 'Family prayer time',
//       title: 'Family Prayer'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
//       alt: 'Spiritual meditation',
//       title: 'Spiritual Growth'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3970982/pexels-photo-3970982.jpeg',
//       alt: 'Community service and outreach',
//       title: 'Community Outreach'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3807516/pexels-photo-3807516.jpeg',
//       alt: 'Worship with raised hands',
//       title: 'Thanksgiving & Praise'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3970981/pexels-photo-3970981.jpeg',
//       alt: 'Church fellowship dinner',
//       title: 'Fellowship Meal'
//     },
//     {
//       url: 'https://images.pexels.com/photos/4101142/pexels-photo-4101142.jpeg',
//       alt: 'Intercessory prayer',
//       title: 'Prayer Intercession'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3807515/pexels-photo-3807515.jpeg',
//       alt: 'Choir and worship team',
//       title: 'Worship Team'
//     },
//     {
//       url: 'https://images.pexels.com/photos/8468088/pexels-photo-8468088.jpeg',
//       alt: 'Children learning about faith',
//       title: 'Children\'s Ministry'
//     },
//     {
//       url: 'https://images.pexels.com/photos/3616842/pexels-photo-3616842.jpeg',
//       alt: 'Baptism ceremony',
//       title: 'Baptism Service'
//     }
//   ];

//   return (
//     <section id="gallery" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <div className="flex items-center justify-center mb-4">
//             <Camera className="w-10 h-10 text-blue-600 mr-3" />
//             <h2 className="text-4xl font-bold text-gray-900">Our Church Life</h2>
//           </div>
//           <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Glimpses of our vibrant community coming together in worship, fellowship, and service
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {images.map((image, index) => (
//             <div
//               key={index}
//               className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
//             >
//               <div className="aspect-square overflow-hidden bg-gray-200">
//                 <img
//                   src={image.url}
//                   alt={image.alt}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   loading="lazy"
//                 />
//               </div>
//               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <div className="absolute bottom-0 left-0 right-0 p-4">
//                   <h3 className="text-white font-bold text-lg">{image.title}</h3>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-16 text-center">
//           <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 inline-block">
//             <p className="text-gray-800 text-lg font-medium mb-2">
//               "Come, let us sing for joy to the LORD; let us shout aloud to the Rock of our salvation."
//             </p>
//             <p className="text-gray-600 text-sm">— Psalm 95:1</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import galleryBg from "../assets/gallery.png";

export default function GalleryPage() {
  return (
    <div
      className="w-full h-screen bg-cover bg-center p-5 m-5"
      style={{ backgroundImage: `url(${galleryBg})` }}
    >
    </div>
  );
}

