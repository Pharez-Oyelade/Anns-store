import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Prenav from "./components/Prenav";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";

const App = () => {
  return (
    <div>
      <Prenav />
      <Navbar />
      <div className="mx-auto px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ann's-place" element={<About />} />
        </Routes>
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
