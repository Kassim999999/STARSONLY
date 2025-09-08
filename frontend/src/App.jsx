import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import CartPage from "./pages/Cart";
import AdminUpload from "./pages/AdminUpload";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/admin" element={<AdminUpload />} />
        </Routes>
      </main>
    </>
  );
}
