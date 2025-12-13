import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import ServiceUs from "./pages/ServiceUs ";
import GalleryUs from "./pages/Gallery";
import Ministry from "./pages/Ministry";
import ContactUs from "./pages/Contact";
import PrayerTower from "./components/PrayerTower";
import WomenFellowship from "./components/WomenFellowship";
import KidsMinistry from "./components/KidsMinistry";
import YouthMinistry from "./components/YouthMinistry";
import VillageMinistry from "./components/VillageMinistry";
import CottagePrayers from "./components/CottagePrayers";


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
         <Route path="/prayer-tower" element={<PrayerTower />} />
        <Route path="/women-fellowship" element={<WomenFellowship />} />
        <Route path="/kids-ministry" element={<KidsMinistry />} />
        <Route path="/youth-ministry" element={<YouthMinistry />} />
        <Route path="/village-ministry" element={<VillageMinistry />} />
        <Route path="/cottage-prayers" element={<CottagePrayers />} />
      </Routes>
    </div>
  );
}

export default App;
