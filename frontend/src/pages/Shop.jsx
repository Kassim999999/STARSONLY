import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/api/products`)
      .then(r => r.json())
      .then(data => setProducts(data || []))
      .catch(err => {
        console.error("Failed fetching products:", err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section style={{ padding: 20 }}>
      <h1 className="page-title">Pocket Chains</h1>
      {loading ? <p>Loading products…</p> : (
        <div className="grid">
          {products.length === 0 ? <p>No products yet. Admin can add products at /admin</p> :
            products.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      )}
    </section>
  );
}
