// FILE: src/pages/CRM.jsx
import "./CRM.css";

const customers = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    phone: "+90 532 111 22 33",
    orders: 12,
    lastOrder: "2 gün önce",
    status: "VIP",
  },
  {
    id: 2,
    name: "Bella Nova",
    phone: "+90 531 444 55 66",
    orders: 5,
    lastOrder: "6 saat önce",
    status: "Aktif",
  },
  {
    id: 3,
    name: "Mert Kafe",
    phone: "+90 535 777 88 99",
    orders: 0,
    lastOrder: "–",
    status: "Yeni",
  },
];

export default function CRM() {
  return (
    <div className="crm-page">
      <div className="page-header">
        <h1 className="page-title">Müşteri CRM</h1>
        <p className="page-subtitle">
          Müşterilerin bilgilerini, sipariş adetlerini ve etkileşim geçmişlerini
          buradan takip edebilirsin.
        </p>
      </div>

      <div className="crm-top-actions">
        <input
          className="input crm-search"
          placeholder="İsim, telefon veya etiket ara..."
        />

        <select className="select crm-filter">
          <option>Tümü</option>
          <option>Aktif</option>
          <option>VIP</option>
          <option>Yeni</option>
        </select>
      </div>

      <div className="card crm-table-card">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Ad Soyad</th>
              <th>Telefon</th>
              <th>Sipariş Sayısı</th>
              <th>Son Sipariş</th>
              <th>Durum</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>{c.orders}</td>
                <td>{c.lastOrder}</td>
                <td>
                  <span
                    className={`crm-status ${
                      c.status === "VIP"
                        ? "status-vip"
                        : c.status === "Aktif"
                        ? "status-active"
                        : "status-new"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>
                  <button className="btn-secondary crm-btn-small">
                    Görüntüle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
