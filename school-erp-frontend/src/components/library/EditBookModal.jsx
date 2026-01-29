import { useEffect, useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";

export default function EditBookModal({ isOpen, onClose, book, onUpdateBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    totalCopies: "",
    availableCopies: "",
    shelf: "",
  });

  useEffect(() => {
    if (book) {
      setFormData(book);
    }
  }, [book]);

  if (!isOpen || !book) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onUpdateBook({
      ...formData,
      totalCopies: Number(formData.totalCopies),
      availableCopies: Number(formData.availableCopies),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold">Edit Book</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
          />

          <Input
            name="author"
            placeholder="Author"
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

          <div className="flex gap-4">
            <Input
              type="number"
              name="totalCopies"
              placeholder="Total Copies"
              value={formData.totalCopies}
              onChange={handleChange}
            />
            <Input
              type="number"
              name="availableCopies"
              placeholder="Available Copies"
              value={formData.availableCopies}
              onChange={handleChange}
            />
          </div>

          <Input
            name="shelf"
            placeholder="Shelf"
            value={formData.shelf}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white">
              Update Book
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
