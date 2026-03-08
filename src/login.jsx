import React from 'react';
import Header from './components/Header';
import './login.css';

export default function Login() {
  return (
    <div className="page-shell login-page">
      <Header compact />

      <main className="page-container login-layout">
        <section className="glass-card login-card">
          <div className="login-card__header">
            <span className="badge">حسابك</span>
            <h1>تسجيل الدخول</h1>
            <p>أدخل بياناتك للوصول إلى حسابك ومتابعة تجربة الشراء.</p>
          </div>

          <form className="login-form">
            <div className="input-group">
              <label htmlFor="email">البريد الإلكتروني أو رقم الهاتف</label>
              <input id="email" name="email" type="text" placeholder="example@email.com"  autoComplete='email'/>
            </div>

            <div className="input-group">
              <label htmlFor="password">كلمة المرور</label>
              <input id="password" name="password" type="password" placeholder="••••••••" autoComplete='password'/>
            </div>

            <div className="login-card__actions-top">
              <a href="#forgot-password">هل نسيت كلمة المرور؟</a>
            </div>

            <button className="primary-btn login-btn" type="submit">
              تسجيل الدخول
            </button>
            <button className="secondary-btn login-btn" type="button">
              تسجيل الدخول عبر Apple
            </button>
          </form>

          <div className="login-links">
            <a href="#join">إنشاء حساب</a>
            <a href="#help">مساعدة</a>
          </div>
        </section>
      </main>
    </div>
  );
}
