import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import Reviews from "./pages/Reviews";
import "./App.css";


function App() {
  return (
    <BrowserRouter>

      {/* ✅ ADD THIS */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/testimonials" element={<Reviews />} />
      </Routes>

      {/* ✅ OPTIONAL */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;