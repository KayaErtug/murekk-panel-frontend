// FILE: murekk-panel-frontend/src/pages/Dashboard.jsx

import React, { useEffect, useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const [clock, setClock] = useState("");

  const today = new Date().toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(
        new Date().toLocaleTimeString("tr-TR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const activityList = [
    { text: "Bella Nova için WhatsApp botu bağlandı", time: "5 dk önce" },
    { text: "Liva Cafe menü güncellendi", time: "25 dk önce" },
    { text: "Yeni müşteri: Denizli Kebap Evi", time: "1 saat önce" },
    { text: "Murekk AI paketi yükseltildi (Pro)", time: "3 saat önce" },
    { text: "Sesli asistan testi tamamlandı", time: "Dün" },
  ];

  const businessList = [
    {
      name: "Bella Nova Restoran",
      status: "Aktif",
      channel: "WhatsApp + Instagram",
    },
    { name: "Liva Cafe", status: "Aktif", channel: "WhatsApp" },
    { name: "Denizli Kebap Evi", status: "Demo", channel: "Sadece Panel" },
  ];

  return (
    <main className="dashboard-main">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Hoş geldin Başkan 👋</h1>
          <p className="dashboard-subtitle">
            Müşterilerini, AI botlarını ve işletmelerini tek panelden yönet.
          </p>
        </div>
        <div className="dashboard-header-right">
          <span className="badge-plan">Murekk Pro</span>
          <span className="badge-date">
            {today} — {clock}
          </span>
        </div>
      </header>

      <section className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-label">Bağlı İşletme</span>
          <h2 className="stat-value">3</h2>
          <p className="stat-desc">Aktif AI kullanan restoran & cafe</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Bugünkü Mesajlar</span>
          <h2 className="stat-value">128</h2>
          <p className="stat-desc">
            WhatsApp, Instagram ve Messenger toplamı
          </p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Dönüşüm Oranı</span>
          <h2 className="stat-value">37%</h2>
          <p className="stat-desc">Sohbetten siparişe dönen konuşmalar</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Asistan Durumu</span>
          <h2 className="stat-value stat-ok">Online</h2>
          <p className="stat-desc">Murekk AI tüm kanallarda aktif</p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Son İşlemler</h2>
            <span className="card-badge">Canlı log</span>
          </div>
          <ul className="activity-list">
            {activityList.map((a, i) => (
              <li key={i} className="activity-item">
                <div className="activity-text">{a.text}</div>
                <div className="activity-time">{a.time}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h2>Bağlı İşletmeler</h2>
            <span className="card-badge">Multi-tenant</span>
          </div>
          <div className="business-list">
            {businessList.map((b, i) => (
              <div key={i} className="business-row">
                <div className="business-info">
                  <div className="business-avatar">{b.name.charAt(0)}</div>
                  <div>
                    <div className="business-name">{b.name}</div>
                    <div className="business-channel">{b.channel}</div>
                  </div>
                </div>
                <div
                  className={`business-status ${
                    b.status === "Aktif" ? "status-active" : "status-demo"
                  }`}
                >
                  {b.status}
                </div>
              </div>
            ))}
          </div>
          <button className="business-btn">+ Yeni İşletme Ekle</button>
        </div>
      </section>
    </main>
  );
}
