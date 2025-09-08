import React from "react";
import "../styles/product.css";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card">
      <div className="card-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">KES {product.price}</p>
        <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </article>
  );
}
