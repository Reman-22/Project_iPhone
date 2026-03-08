import React from "react";
export default function ProductCard({ product }) {
  return (
    <article className="product-card glass-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={product.image} alt={product.name} />
      </div>

      <div className="product-card__content">
        <div className="product-card__top">
          <span className="badge">{product.network}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <ul className="product-card__specs">
          <li><strong>الذاكرة:</strong> {product.storage}</li>
          <li><strong>الكاميرا:</strong> {product.camera}</li>
          <li><strong>النظام:</strong> {product.os}</li>
          <li><strong>الشاشة:</strong> {product.screen}</li>
        </ul>

        <div className="product-card__footer">
          <strong className="product-card__price">{product.price}</strong>
          <div className="product-card__actions">
            <button className="secondary-btn" type="button">اقرأ المزيد</button>
            <button className="primary-btn" type="button">شراء الآن</button>
          </div>
        </div>
      </div>
    </article>
  );
}
