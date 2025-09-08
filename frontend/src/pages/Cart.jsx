import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function CartPage() {
  const { cart, total, updateQty, removeFromCart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleCheckout(e) {
    e.preventDefault();
    if (!phone) return alert("Please enter phone in format 2547XXXXXXXX");

    setLoading(true);
    try {
      const res = await fetch(`${API}/stk_push`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, address, amount: total })
      });
      const data = await res.json();
      setStatus({ ok: true, data });
      // keep cart until callback confirms — you may clear after success
    } catch (err) {
      console.error(err);
      setStatus({ ok: false, error: String(err) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ padding: 20 }}>
      <h1 className="page-title">Your Cart</h1>
      {cart.length === 0 ? <p>Your cart is empty</p> : (
        <>
          <div className="cart-list">
            {cart.map(i => (
              <div key={i.id} className="cart-item">
                <img src={i.image} alt={i.name} />
                <div className="cart-item-info">
                  <strong>{i.name}</strong>
                  <div>KES {i.price * i.qty}</div>
                  <div>
                    <button onClick={() => updateQty(i.id, i.qty - 1)}>-</button>
                    <span className="qty">{i.qty}</span>
                    <button onClick={() => updateQty(i.id, i.qty + 1)}>+</button>
                    <button className="link" onClick={() => removeFromCart(i.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: KES {total}</h3>
            <form onSubmit={handleCheckout} className="checkout-form">
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" />
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone (2547...)" required />
              <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Delivery address" />
              <button type="submit" className="btn" disabled={loading}>
                {loading ? "Processing…" : "Pay with M-Pesa"}
              </button>
            </form>
            <button className="btn ghost" onClick={clearCart}>Clear cart</button>
            {status && <pre className="mt">{JSON.stringify(status, null, 2)}</pre>}
          </div>
        </>
      )}
    </section>
  );
}
