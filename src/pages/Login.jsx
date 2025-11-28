// FILE: murekk-panel-frontend/src/pages/Login.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("demo@murekkapp.com");
  const [password, setPassword] = useState("123456");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend entegrasyonu geldiğinde burası güncellenecek.
    if (email && password) {
      navigate("/");
    }
  };

  return (
    <div className="login-root">
      <div className="login-card glass-card">
        <div className="login-logo-circle">M</div>
        <h1 className="login-title">Murekk APP Panel</h1>
        <p className="login-subtitle">
          Demo hesap ile panele giriş yapabilir, tüm özellikleri
          inceleyebilirsin.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label className="label">E-posta</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@murekkapp.com"
            />
          </div>

          <div className="login-field">
            <label className="label">Şifre</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn-primary">
              Panele Giriş Yap
            </button>
            <span className="login-small">Demo hesap otomatik dolduruldu</span>
          </div>
        </form>
      </div>
    </div>
  );
}
