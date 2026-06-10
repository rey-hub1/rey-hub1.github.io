import { useEffect, useState } from "react";
import { Button } from "../Button/Button";

const emptyForm = {
  title: "",
  description: "",
  link: "",
  image_url: "",
  tech_stack: "",
  order_index: 0,
};

export default function ProjectForm({ initialValues, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || "",
        description: initialValues.description || "",
        link: initialValues.link || "",
        image_url: initialValues.image_url || "",
        tech_stack: Array.isArray(initialValues.tech_stack)
          ? initialValues.tech_stack.join(", ")
          : "",
        order_index: initialValues.order_index ?? 0,
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: form.title,
      description: form.description,
      link: form.link,
      image_url: form.image_url,
      tech_stack: form.tech_stack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      order_index: Number(form.order_index) || 0,
    });
  };

  const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-line p-6 rounded-2xl transition-colors duration-300">
      <h3 className="text-lg font-display font-semibold text-ink">
        {initialValues ? "Edit Project" : "Tambah Project"}
      </h3>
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
        placeholder="Project Link (https://...)"
        className={inputClasses}
      />
      <input
        name="image_url"
        value={form.image_url}
        onChange={handleChange}
        placeholder="Image URL"
        className={inputClasses}
      />
      <input
        name="tech_stack"
        value={form.tech_stack}
        onChange={handleChange}
        placeholder="Tech stack (pisahkan dengan koma)"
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
