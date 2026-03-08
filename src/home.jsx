import React from 'react';
import { Link } from 'react-router-dom';
import Header from './components/Header';
import './home.css';

export default function Home() {
  return (
    <div className="page-shell home-page">
      <Header />

      <main className="page-container home-hero">
        <section className="home-hero__content">
          <span className="badge">أحدث موديلات iPhone</span>
          <h1>ابدأ تجربة شراء أسرع وأكثر احترافية</h1>
          <p>
            واجهة حديثة ومتجاوبة تتيح لك تصفح المنتجات، قراءة التفاصيل، والوصول السريع
            إلى صفحة تسجيل الدخول وصفحة التعريف بالشركة.
          </p>

          <div className="home-hero__actions">
            <Link className="primary-btn home-hero__button" to="/products">
              استعراض المنتجات
            </Link>
            <Link className="secondary-btn home-hero__button" to="/login">
              تسجيل الدخول
            </Link>
          </div>

          <div className="home-hero__stats">
            <div className="glass-card home-stat">
              <strong>8+</strong>
              <span>منتجات معروضة</span>
            </div>
            <div className="glass-card home-stat">
              <strong>العروض</strong>
              <span> 50%</span>
            </div>
            <div className="glass-card home-stat">
              <strong>الأكثر مبيعاً</strong>
              <span> iPhone 15 pro max</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
