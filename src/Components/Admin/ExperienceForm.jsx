import { useEffect, useState } from "react";
import { Button } from "../Button/Button";

const emptyForm = {
  year: "",
  end_year: "",
  title: "",
  description: "",
  link: "",
  order_index: 0,
  has_modal: false,
  modal_description: "",
};

export default function ExperienceForm({ initialValues, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialValues) {
      setForm({
        year: initialValues.year || "",
        end_year: initialValues.end_year || "",
        title: initialValues.title || "",
        description: initialValues.description || "",
        link: initialValues.link || "",
        order_index: initialValues.order_index ?? 0,
        has_modal: initialValues.has_modal || false,
        modal_description: initialValues.modal_description || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit({
      year: form.year,
      end_year: form.end_year || null,
      title: form.title,
      description: form.description,
      link: form.link,
      order_index: Number(form.order_index) || 0,
      has_modal: form.has_modal,
      modal_description: form.modal_description,
    });

    if (success && !initialValues) {
      setForm(emptyForm);
    }
  };

  const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-line p-6 rounded-2xl transition-colors duration-300">
      <h3 className="text-lg font-display font-semibold text-ink">
        {initialValues ? "Edit Experience" : "Tambah Experience"}
      </h3>
      <div className="flex gap-3">
        <input
          name="year"
          value={form.year}
          onChange={handleChange}
          placeholder="Year (e.g. 2024)"
          required
          className={inputClasses}
        />
        <input
          name="end_year"
          value={form.end_year}
          onChange={handleChange}
          placeholder="End Year (opsional, e.g. 2027)"
          className={inputClasses}
        />
      </div>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className={inputClasses}
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        rows={4}
        className={inputClasses}
      />
      <input
        name="link"
        value={form.link}
        onChange={handleChange}
        placeholder="Link (optional, default #)"
        className={inputClasses}
      />
      <input
        type="number"
        name="order_index"
        value={form.order_index}
        onChange={handleChange}
        placeholder="Order"
        className={inputClasses}
      />

      <label className="flex items-center gap-2 text-sm text-ink cursor-pointer">
        <input
          type="checkbox"
          name="has_modal"
          checked={form.has_modal}
          onChange={handleChange}
          className="accent-accent"
        />
        Tampilkan modal detail saat item diklik
      </label>

      {form.has_modal && (
        <textarea
          name="modal_description"
          value={form.modal_description}
          onChange={handleChange}
          placeholder="Detail untuk modal"
          rows={4}
          className={inputClasses}
        />
      )}

      <div className="flex gap-3">
        <Button type="submit">{initialValues ? "Simpan" : "Tambah"}</Button>
        {initialValues && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
        )}
      </div>
    </form>
  );
}
