import { useState } from "react";
import { Button } from "../Button/Button";
import { supabase } from "../../lib/supabaseClient";

export default function SettingsForm({ settings, onSubmit }) {
  const [cvFile, setCvFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cvFile) return;

    setUploading(true);
    const ext = cvFile.name.split(".").pop();
    const path = `cv-${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("site-assets")
      .upload(path, cvFile);

    setUploading(false);

    if (uploadError) {
      alert(`Upload gagal: ${uploadError.message}`);
      return;
    }

    const { data } = supabase.storage.from("site-assets").getPublicUrl(path);
    onSubmit({ cv_url: data.publicUrl });
    setCvFile(null);
  };

  const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-line p-6 rounded-2xl transition-colors duration-300 max-w-md">
      <h3 className="text-lg font-display font-semibold text-ink">CV</h3>

      {settings?.cv_url && (
        <a
          href={settings.cv_url}
          target="_blank"
          rel="noreferrer"
          className="text-accent text-sm hover:underline break-all"
        >
          CV saat ini
        </a>
      )}

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className={`${inputClasses} file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-accent file:text-bg file:cursor-pointer cursor-pointer`}
      />

      <Button type="submit" disabled={!cvFile || uploading}>
        {uploading ? "Mengunggah..." : "Upload CV"}
      </Button>
    </form>
  );
}
