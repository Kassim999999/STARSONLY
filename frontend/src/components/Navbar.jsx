import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { cart } = useCart();
  const qty = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">STARSONLY</Link>
        <nav className="nav-links">
          <Link to="/">Shop</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/cart" className="cart-link">Cart <span className="badge">{qty}</span></Link>
        </nav>
      </div>
    </header>
  );
}
