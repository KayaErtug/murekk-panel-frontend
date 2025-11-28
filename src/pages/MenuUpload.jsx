// FILE: murekk-panel-frontend/src/pages/MenuUpload.jsx

import "./MenuUpload.css";

export default function MenuUpload() {
  return (
    <div className="menu-page">
      <div className="page-header">
        <h1 className="page-title">Menü Yükleme</h1>
        <p className="page-subtitle">
          Excel, PDF veya görsel menünü yükleyip AI&apos;a okutabilirsin.
        </p>
      </div>

      <div className="card menu-card">
        <div className="menu-left">
          <div className="label">Menü Dosyası</div>
          <label className="upload-area">
            <input type="file" hidden />
            <span className="upload-main-text">
              Dosyanı buraya sürükle veya tıkla
            </span>
            <span className="upload-sub-text">
              Desteklenen formatlar: .xlsx, .csv, .pdf, .jpg, .png
            </span>
          </label>

          <button className="btn-primary menu-btn">Menüyü İşle</button>
        </div>

        <div className="menu-right">
          <div className="label">Önizleme (Örnek)</div>
          <div className="menu-preview">
            <div className="menu-line">
              <span>Adana Kebap</span>
              <span>210 TL</span>
            </div>
            <div className="menu-line">
              <span>Murekk Burger</span>
              <span>195 TL</span>
            </div>
            <div className="menu-line">
              <span>Trüflü Patates</span>
              <span>95 TL</span>
            </div>
            <div className="menu-line">
              <span>Limonata</span>
              <span>55 TL</span>
            </div>
          </div>
          <p className="menu-note">
            AI, menüyü satır satır okuyup ürün adı, açıklama ve fiyat olarak
            ayrıştıracak.
          </p>
        </div>
      </div>
    </div>
  );
}
