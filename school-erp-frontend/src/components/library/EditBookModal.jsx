import { useEffect, useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { updateBook } from "../../services/libraryService.js";

export default function EditBookModal({ isOpen, onClose, book, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    totalCopies: "",
    availableCopies: "",
    location: "",
  });
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const updatedBookData = {
        ...formData,
        totalCopies: Number(formData.totalCopies)
      };
      // Note: availableCopies is handled by backend logic mostly, but we can send it if needed. 
      // Backend logic: "availableCopies = book.availableCopies + copyDifference" so we only need to send totalCopies really if we want that logic.
      // But if admin manually edits availableCopies, backend should respect it? 
      // The backend controller I wrote uses "totalCopies" difference to adjust availableCopies automatically. It does NOT explicitly set availableCopies from body.
      // So for now, we rely on totalCopies adjustment.

      await updateBook(book._id, updatedBookData);
      onSuccess();
    } catch (error) {
      console.error("Failed to update book", error);
      alert("Failed to update book");
    } finally {
      setLoading(false);
    }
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
            <div className="flex-1">
              <label className="text-xs text-gray-500 ml-1">Total Copies</label>
              <Input
                type="number"
                name="totalCopies"
                placeholder="Total Copies"
                value={formData.totalCopies}
                onChange={handleChange}
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 ml-1">Available Copies (Read Only)</label>
              <Input
                type="number"
                name="availableCopies"
                placeholder="Available Copies"
                value={formData.availableCopies}
                disabled
                className="bg-gray-100 cursor-not-allowed"
              />
            </div>
          </div>

          <Input
            name="location"
            placeholder="Location/Shelf"
            value={formData.location}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
              {loading ? "Updating..." : "Update Book"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
