import React, { useState } from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminUpload() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !price || !image) return setMsg("All fields required");

    const fd = new FormData();
    fd.append("name", name);
    fd.append("price", price);
    fd.append("image", image);

    const res = await fetch(`${API}/api/products`, {
      method: "POST",
      body: fd
    });

    const data = await res.json();
    if (res.ok) {
      setMsg("Product added!");
      setName(""); setPrice(""); setImage(null);
    } else {
      setMsg(data.error || "Upload failed");
    }
  }

  return (
    <section style={{ padding: 20 }}>
      <h1 className="page-title">Admin — Add Product</h1>
      <form className="admin-form" onSubmit={handleSubmit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" required />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" type="number" required />
        <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} required />
        <button type="submit" className="btn">Upload product</button>
      </form>
      {msg && <p className="muted">{msg}</p>}
      <p className="muted">Products will be available on the shop after upload.</p>
    </section>
  );
}
