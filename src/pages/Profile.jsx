// FILE: murekk-panel-frontend/src/pages/Profile.jsx

import { useState, useRef } from "react";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import axios from "axios";

import "./Profile.css";

export default function Profile() {
  const [image, setImage] = useState(null);
  const cropperRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const selectFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
  };

  const savePhoto = async () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    const blob = await new Promise((resolve) =>
      cropper.getCroppedCanvas().toBlob(resolve)
    );

    const fd = new FormData();
    fd.append("photo", blob, "avatar.png");

    const res = await axios.post(
      "http://localhost:4000/user/upload-photo",
      fd
    );

    setPreview("http://localhost:4000/" + res.data.photo);
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1 className="page-title">Profil Ayarları</h1>
        <p className="page-subtitle">
          Hesap bilgilerini ve profil fotoğrafını buradan yönetebilirsin.
        </p>
      </div>

      <div className="card profile-card">
        <div className="profile-left">
          <div className="label">Profil Fotoğrafı</div>

          <label className="btn-secondary file-btn">
            Fotoğraf Seç
            <input type="file" hidden onChange={selectFile} />
          </label>

          {image && (
            <>
              <div className="cropper-wrapper">
                <Cropper
                  src={image}
                  ref={cropperRef}
                  style={{ height: 260, width: "100%" }}
                  aspectRatio={1}
                  viewMode={1}
                  background={false}
                  autoCropArea={1}
                  guides={false}
                />
              </div>
              <button className="btn-primary save-btn" onClick={savePhoto}>
                Kaydet
              </button>
            </>
          )}

          {preview && (
            <div className="preview-wrapper">
              <div className="label">Güncel Fotoğraf</div>
              <img src={preview} alt="profile" className="preview-img" />
            </div>
          )}
        </div>

        <div className="profile-right">
          <div className="label">İsim</div>
          <input className="input" placeholder="Demo Restoran" />

          <div className="label">E-posta</div>
          <input className="input" placeholder="demo@murekkapp.com" />

          <div className="label">Telefon</div>
          <input className="input" placeholder="+90 532 000 00 00" />

          <div className="label">Şifre</div>
          <input className="input" type="password" placeholder="••••••••" />

          <div className="profile-actions">
            <button className="btn-secondary">İptal</button>
            <button className="btn-primary">Profili Güncelle</button>
          </div>
        </div>
      </div>
    </div>
  );
}
