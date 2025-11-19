import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import ServiceUs from "./pages/ServiceUs ";


function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServiceUs/>} />
      </Routes>
    </div>
  );
}

export default App;
