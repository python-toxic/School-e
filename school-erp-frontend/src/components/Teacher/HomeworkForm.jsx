import { useState } from "react";

export default function AddHomeworkForm({ onAdd }) {
  const [form, setForm] = useState({
    className: "",
    subject: "",
    title: "",
    description: "",
    dueDate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({
      className: "",
      subject: "",
      title: "",
      description: "",
      dueDate: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-5 space-y-4"
    >
      <div className="grid grid-cols-2 gap-4">
        <input
          name="className"
          placeholder="Class (e.g. 10-A)"
          value={form.className}
          onChange={handleChange}
          className="input"
          required
        />
        <input
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          className="input"
          required
        />
      </div>

      <input
        name="title"
        placeholder="Homework Title"
        value={form.title}
        onChange={handleChange}
        className="input w-full"
        required
      />

      <textarea
        name="description"
        placeholder="Homework Description"
        value={form.description}
        onChange={handleChange}
        className="input w-full h-24"
        required
      />

      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
        className="input"
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Assign Homework
      </button>
    </form>
  );
}
