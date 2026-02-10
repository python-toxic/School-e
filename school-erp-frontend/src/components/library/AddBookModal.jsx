import { useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { createBook } from "../../services/libraryService.js";

export default function AddBookModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    totalCopies: "",
    location: "",
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author || !formData.totalCopies) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      const newBook = {
        ...formData,
        totalCopies: Number(formData.totalCopies),
      };

      await createBook(newBook);

      // Reset form
      setFormData({
        title: "",
        author: "",
        category: "",
        isbn: "",
        totalCopies: "",
        location: "",
      });

      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Failed to add book. " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold">Add New Book</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="title"
            placeholder="Book Title *"
            value={formData.title}
            onChange={handleChange}
          />

          <Input
            name="author"
            placeholder="Author *"
            value={formData.author}
            onChange={handleChange}
          />

          <Input
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
          />

          <Input
            name="isbn"
            placeholder="ISBN"
            value={formData.isbn}
            onChange={handleChange}
          />

          <Input
            type="number"
            name="totalCopies"
            placeholder="Total Copies *"
            value={formData.totalCopies}
            onChange={handleChange}
          />

          <Input
            name="location"
            placeholder="Location/Shelf (eg: A1, B2)"
            value={formData.location}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button className="bg-red-600 hover:bg-red-700  text-white" type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white" disabled={loading}>{loading ? "Adding..." : "Add Book"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
