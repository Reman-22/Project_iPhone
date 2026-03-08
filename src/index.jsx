import React from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import { products } from './data/products';
import './style.css';

export default function ProductsPage() {
  return (
    <div className="page-shell products-page">
      <Header />

      <main className="page-container products-layout">
        <section className="products-hero glass-card">
          <div>
            <span className="badge">مجموعة مختارة</span>
            <h1 className="section-title">تشكيلة هواتف iPhone</h1>
            <p className="section-text">
              استعرض مجموعة الأجهزة ببطاقات عرض احترافية، معلومات أوضح، ومساحات منظمة
              تجعل تصفح المحتوى أسهل على جميع الأجهزة.
            </p>
          </div>

          <div className="products-hero__stats">
            <div>
              <strong>8</strong>
              <span>أجهزة متاحة</span>
            </div>
            <div>
              <strong>5G</strong>
              <span>خيارات متعددة</span>
            </div>
            <div>
              <strong>UI</strong>
              <span>تصميم حديث</span>
            </div>
          </div>
        </section>

        <section className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}
