import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { FiX } from "react-icons/fi";
import { Button } from "../Button/Button";
import { getCroppedImageFile } from "../../lib/cropImage";

const ORIENTATIONS = {
  horizontal: { label: "Horizontal (16:9)", ratio: 16 / 9 },
  vertical: { label: "Vertical (9:16)", ratio: 9 / 16 },
};

const CROP_HEIGHT = "min(55vh, 420px)";

export default function ImageCropModal({ image, onCancel, onCropped }) {
  const [orientation, setOrientation] = useState("horizontal");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [processing, setProcessing] = useState(false);
  const { ratio } = ORIENTATIONS[orientation];

  const handleOrientationChange = (value) => {
    setOrientation(value);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  const onCropComplete = useCallback((_, areaPixels) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleConfirm = async () => {
    if (!croppedAreaPixels) return;
    setProcessing(true);
    try {
      const webpName = image.file.name.replace(/\.[^.]+$/, "") + ".webp";
      const file = await getCroppedImageFile(image.preview, croppedAreaPixels, webpName);
      onCropped(file);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-bg border-2 border-line p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-ink">
            Crop Gambar ({orientation === "horizontal" ? "16:9" : "9:16"})
          </h3>
          <button onClick={onCancel} className="cursor-target text-ink hover:text-accent">
            <FiX size={20} />
          </button>
        </div>

        <div className="flex gap-2">
          {Object.entries(ORIENTATIONS).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleOrientationChange(key)}
              className={`flex-1 px-3 py-2 text-sm rounded-lg border transition-colors ${
                orientation === key
                  ? "border-accent bg-accent text-bg"
                  : "border-line text-ink hover:border-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className="relative mx-auto bg-surface"
          style={{ height: CROP_HEIGHT, width: `min(100%, calc(${CROP_HEIGHT} * ${ratio}))` }}
        >
          <Cropper
            image={image.preview}
            crop={crop}
            zoom={zoom}
            aspect={ratio}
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
