import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import ServiceUs from "./pages/ServiceUs ";
import GalleryUs from "./pages/Gallery";
import Ministry from "./pages/Ministry";
import ContactUs from "./pages/Contact";


function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServiceUs/>} />
        <Route path="/ministries" element={<Ministry/>} />
        <Route path="/gallery" element={<GalleryUs/>} />
        <Route path="/contact" element={<ContactUs/>} />
      </Routes>
    </div>
  );
}

export default App;
