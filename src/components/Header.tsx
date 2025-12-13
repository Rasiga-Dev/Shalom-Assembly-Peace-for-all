// import { Menu, X } from 'lucide-react';
// import { useState } from 'react';
// import logo from '../assets/123.jpg'

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const scrollToSection = (id: string) => {
//     const element = document.getElementById(id);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setIsMenuOpen(false);
//     }
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center space-x-3">
//             <img
//               src={logo}
//               alt="Shalom Assembly Logo"
//               className="w-16 h-16"
//             />

//             <div>
//               <h1 className="text-xl font-bold text-gray-900">Shalom Assembly</h1>
//               <p className="text-xs text-gray-600">Peace for all</p>
//             </div>
//           </div>

//           <nav className="hidden md:flex space-x-8">
//             <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition">Home</button>
//             <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition">About</button>
//             <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition">Services</button>
//             <button onClick={() => scrollToSection('ministries')} className="text-gray-700 hover:text-blue-600 transition">Ministries</button>
//             <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-blue-600 transition">Gallery</button>
//             <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition">Contact</button>
//           </nav>

//           <button
//             className="md:hidden"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="md:hidden bg-white border-t">
//           <nav className="flex flex-col space-y-4 px-4 py-4">
//             <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition text-left">Home</button>
//             <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition text-left">About</button>
//             <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition text-left">Services</button>
//             <button onClick={() => scrollToSection('ministries')} className="text-gray-700 hover:text-blue-600 transition text-left">Ministries</button>
//             <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-blue-600 transition text-left">Gallery</button>
//             <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition text-left">Contact</button>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/123.jpg";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation(); // for active menu highlight

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Ministries", path: "/ministries" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo + Text */}
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Shalom Assembly Logo" className="w-16 h-16" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Peace For All</h1>
              <p className="text-xs text-gray-600">Shalom Assembly</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition ${
                  location.pathname === item.path
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col space-y-4 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-left transition ${
                  location.pathname === item.path
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
