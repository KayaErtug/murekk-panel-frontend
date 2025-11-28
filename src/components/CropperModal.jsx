// FILE: murekk-panel-frontend/src/components/CropperModal.jsx

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import "./CropperModal.css";

export default function CropperModal({ image, onClose, onCropDone }) {
  const [zoom, setZoom] = useState(1);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((croppedArea, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  async function getCroppedImage() {
    const img = await cropImage(image, croppedAreaPixels);
    onCropDone(img);
  }

  async function cropImage(src, crop) {
    const img = new Image();
    img.src = src;

    await new Promise((res) => (img.onload = res));

    const canvas = document.createElement("canvas");
    canvas.width = crop.width;
    canvas.height = crop.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(
      img,
      crop.x,
      crop.y,
      crop.width,
      crop.height,
      0,
      0,
      crop.width,
      crop.height
    );

    return canvas.toDataURL("image/png");
  }

  return (
    <div className="cropper-overlay">
      <div className="cropper-modal">

        <h2>Fotoğrafı Kırp</h2>

        <div className="cropper-container">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="crop-controls">
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={zoom}
            onChange={(e) => setZoom(e.target.value)}
          />
        </div>

        <div className="cropper-buttons">
          <button className="cancel-btn" onClick={onClose}>İptal</button>
          <button className="save-btn" onClick={getCroppedImage}>Kaydet</button>
        </div>
      </div>
    </div>
  );
}
