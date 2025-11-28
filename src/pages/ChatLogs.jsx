// FILE: murekk-panel-frontend/src/pages/ChatLogs.jsx

import "./ChatLogs.css";

const demoMessages = [
  {
    id: 1,
    from: "user",
    text: "Merhaba, menünüzde Adana kebap var mı?",
    time: "12:01",
  },
  {
    id: 2,
    from: "bot",
    text: "Merhaba başkan 👋 Menümüzde Adana kebap mevcut. Dilerseniz yanına ayran da ekleyebilirim.",
    time: "12:01",
  },
  {
    id: 3,
    from: "user",
    text: "2 porsiyon söyleyeyim.",
    time: "12:02",
  },
  {
    id: 4,
    from: "bot",
    text: "Tamamdır, 2 porsiyon Adana kebap ekledim. Adres bilgilerinizi paylaşır mısınız?",
    time: "12:02",
  },
];

export default function ChatLogs() {
  return (
    <div className="chatlogs-page">
      <div className="page-header">
        <h1 className="page-title">Chat Logları</h1>
        <p className="page-subtitle">
          Müşterilerle yapılan konuşmaları burada görüntüleyebilirsin.
        </p>
      </div>

      <div className="chatlogs-layout">
        <div className="card chatlogs-sidebar">
          <div className="chatlogs-search">
            <input
              className="input"
              placeholder="İsim, numara veya mesaj ara..."
            />
          </div>

          <div className="chatlogs-list">
            <div className="chat-item active">
              <div className="chat-avatar">B</div>
              <div className="chat-meta">
                <div className="chat-name">Bella Nova</div>
                <div className="chat-last">“Adana kebap var mı?”</div>
              </div>
              <div className="chat-time">12:02</div>
            </div>
            <div className="chat-item">
              <div className="chat-avatar">L</div>
              <div className="chat-meta">
                <div className="chat-name">Liva Cafe</div>
                <div className="chat-last">“Kahvaltı saat kaça kadar?”</div>
              </div>
              <div className="chat-time">11:20</div>
            </div>
          </div>
        </div>

        <div className="card chatlogs-chatbox">
          <div className="chat-header">
            <div>
              <div className="chat-header-title">Bella Nova</div>
              <div className="chat-header-sub">WhatsApp • +90 5••• •• ••</div>
            </div>
            <button className="btn-secondary">Müşteri Kartı</button>
          </div>

          <div className="chat-messages">
            {demoMessages.map((m) => (
              <div
                key={m.id}
                className={`chat-bubble ${
                  m.from === "user" ? "from-user" : "from-bot"
                }`}
              >
                <div className="chat-text">{m.text}</div>
                <div className="chat-meta-time">{m.time}</div>
              </div>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              className="input chat-input"
              placeholder="Mesaj yaz (logları değiştirmez, sadece test)..."
            />
            <button className="btn-primary">Gönder</button>
          </div>
        </div>
      </div>
    </div>
  );
}
