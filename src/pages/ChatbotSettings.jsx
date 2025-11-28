// FILE: src/pages/ChatbotSettings.jsx
import "./ChatbotSettings.css";

export default function ChatbotSettings() {
  return (
    <div className="ai-settings-page">

      {/* ÜST BAŞLIK */}
      <div className="page-header">
        <h1 className="page-title">AI Asistan Ayarları</h1>
        <p className="page-subtitle">
          Murekk AI'nin tüm davranışlarını, kanallarını, motorlarını ve rol özelliklerini buradan yönetebilirsin.
        </p>
      </div>

      <div className="ai-grid">

        {/* ======================== GENEL AYARLAR ======================== */}
        <div className="card ai-card">
          <h2 className="ai-card-title">Genel Bot Ayarları</h2>

          <div className="ai-row">
            <div>
              <div className="label">Bot Durumu</div>
              <p className="help">Bot kapalı iken hiçbir kanaldan otomatik cevap vermez.</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider" />
            </label>
          </div>

          <div className="ai-field">
            <label className="label">Karşılama Mesajı</label>
            <input
              className="input"
              placeholder="Merhaba, Murekk AI! Sipariş vermek veya bilgi almak için yazabilirsiniz 🤖"
            />
          </div>

          <div className="ai-2col">
            <div className="ai-field">
              <label className="label">Minimum Sipariş Tutarı (TL)</label>
              <input className="input" type="number" placeholder="200" />
            </div>

            <div className="ai-field">
              <label className="label">Hitap Şekli</label>
              <select className="select">
                <option>Başkan</option>
                <option>Usta</option>
                <option>Misafirimiz</option>
                <option>Değerli Müşterimiz</option>
              </select>
            </div>
          </div>
        </div>

        {/* ======================== YAPAY ZEKA MOTORU ======================== */}
        <div className="card ai-card">
          <h2 className="ai-card-title">Yapay Zeka Motoru</h2>

          <div className="ai-2col">
            <div className="ai-field">
              <label className="label">Model</label>
              <select className="select">
                <option>GPT-4o</option>
                <option>GPT-4o-mini</option>
                <option>GPT-5.1</option>
              </select>
            </div>
            <div className="ai-field">
              <label className="label">Asistan Modu</label>
              <select className="select">
                <option>Restoran / Cafe</option>
                <option>Satış Modu</option>
                <option>Bilgi Modu</option>
              </select>
            </div>
          </div>

          <div className="ai-field">
            <label className="label">Sistem Prompt</label>
            <textarea
              className="textarea"
              placeholder="Asistanın kişiliğini ve yapması/ yapmaması gerekenleri detaylıca buraya yaz..."
            />
          </div>

          <div className="ai-2col">
            <div className="ai-field">
              <label className="label">Token Limiti</label>
              <input className="input" type="number" placeholder="4096" />
            </div>
            <div className="ai-field">
              <label className="label">Cevap Süresi (sn)</label>
              <input className="input" type="number" placeholder="12" />
            </div>
          </div>
        </div>

        {/* ======================== KANAL AYARLARI ======================== */}
        <div className="card ai-card">
          <h2 className="ai-card-title">WhatsApp – Instagram – Messenger</h2>

          <div className="ai-field">
            <label className="label">WhatsApp Telefon Numarası</label>
            <input className="input" placeholder="+90 532 000 00 00" />
          </div>

          <div className="ai-field">
            <label className="label">Meta Business ID</label>
            <input className="input" placeholder="123456789012345" />
          </div>

          <div className="ai-field">
            <label className="label">Access Token</label>
            <input className="input" type="password" placeholder="EAAJ...." />
          </div>

          <div className="ai-field">
            <label className="label">Webhook URL</label>
            <input className="input" placeholder="https://murekkapp.com/webhooks/meta" />
          </div>

          <div className="channel-status">
            <span className="status-dot online"></span>
            WhatsApp Cloud API Bağlı
          </div>
        </div>

        {/* ======================== KARAKTER (ROLE ENGINE) ======================== */}
        <div className="card ai-card">
          <h2 className="ai-card-title">Bot Karakteri (Role Engine)</h2>

          <div className="ai-field">
            <label className="label">Persona</label>
            <select className="select">
              <option>Samimi Garson</option>
              <option>Premium Garson</option>
              <option>Enerjik / Sokak Ağzı</option>
              <option>Kibar & Resmi</option>
            </select>
          </div>

          <div className="ai-2col">
            <div className="ai-field">
              <label className="label">Emoji Kullanımı</label>
              <select className="select">
                <option>Yoğun</option>
                <option>Orta</option>
                <option>Kapalı</option>
              </select>
            </div>
            <div className="ai-field">
              <label className="label">Konuşma Stili</label>
              <select className="select">
                <option>Hızlı</option>
                <option>Doğal</option>
                <option>Yavaş & Sakin</option>
              </select>
            </div>
          </div>

          <div className="ai-footer">
            <button className="btn-secondary">Varsayılan</button>
            <button className="btn-primary">Kaydet</button>
          </div>
        </div>
      </div>
    </div>
  );
}
