import React from 'react';
import Header from './components/Header';
import './about.css';

export default function About() {
  return (
    <div className="page-shell about-page">
      <Header compact />

      <main className="page-container about-layout">
        <section className="glass-card about-intro">
          <span className="badge">من نحن</span>
          <h1 className="section-title">نبني تجربة رقمية أسهل لعشاق iPhone</h1>
          <p className="section-text">
            تأسست شركة iPhone Mobile لتقديم تجربة عرض وتسويق أكثر وضوحًا وأناقة. نجمع بين شغف التصميم وقوة البرمجة لنضع بين يديك منصة تفاعلية تجعل الوصول الى أحدث أجهزة Apple  أسهل وأكثر سلاسة .
          </p>
        </section>

        <section className="about-grid">
          <article className="glass-card about-card">
            <h2>رؤيتنا</h2>
            <p>
              تصميم متجر عصري يقدّم المنتجات بطريقة احترافية ويجعل الوصول للمعلومات أسرع
              وأكثر وضوحًا للمستخدم.
            </p>
          </article>

          <article className="glass-card about-card">
            <h2> تاريخنا</h2>
            <p>
                تأسست شركة آيفون في عام 2007 وهي واحدة من الشركات الرائدة في مجال التكنولوجيا والهواتف الذكية .
                تقدم آيفون مجموعة واسعة من المنتجات التي تجمع بين التصميم الأنيق والتكنولوجيا المتقدمة .
            </p>
          </article>

          <article className="glass-card about-card about-contact">
            <h2>تواصل معنا</h2>
            <ul>
              <li>البريد الإلكتروني: info@iphone.com</li>
              <li>الدعم: متاح طوال الأسبوع</li>
              <li>الرد السريع على الاستفسارات والطلبات</li>
            </ul>
          </article>
        </section>
      </main>

      <footer className="about-footer">
        <div className="page-container">
          <p>© 2026 iPhone Mobile. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
