import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { FiX } from "react-icons/fi";
import { Button } from "../Button/Button";
import { getCroppedImageFile } from "../../lib/cropImage";

export default function ImageCropModal({ image, onCancel, onCropped }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [processing, setProcessing] = useState(false);

  const onCropComplete = useCallback((_, areaPixels) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleConfirm = async () => {
    if (!croppedAreaPixels) return;
    setProcessing(true);
    try {
      const file = await getCroppedImageFile(image.preview, croppedAreaPixels, image.file.name);
      onCropped(file);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-bg border-2 border-line p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-ink">Crop Gambar (16:9)</h3>
          <button onClick={onCancel} className="cursor-target text-ink hover:text-accent">
            <FiX size={20} />
          </button>
        </div>

        <div className="relative w-full aspect-video bg-surface">
          <Cropper
            image={image.preview}
            crop={crop}
            zoom={zoom}
            aspect={16 / 9}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="w-full accent-accent"
        />

        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button type="button" onClick={handleConfirm} disabled={processing}>
            {processing ? "Memproses..." : "Crop & Tambah"}
          </Button>
        </div>
      </div>
    </div>
  );
}
