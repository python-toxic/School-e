import { useState } from "react";
import libraryData from "../../data/Admin/library.data.js";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import AddBookModal from "../../components/library/AddBookModal.jsx";
import EditBookModal from "../../components/library/EditBookModal.jsx";

export default function AdminLibraryPage() {
  const [books, setBooks] = useState(libraryData);
  const [search, setSearch] = useState("");

  // Add Book Modal
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);

  // Edit Book Modal
  const [isEditBookOpen, setIsEditBookOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= HANDLERS ================= */

  const handleAddBook = (newBook) => {
    setBooks((prev) => [...prev, newBook]);
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setIsEditBookOpen(true);
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  };

  const handleDeleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Library Management</h1>
        <Button
          onClick={() => setIsAddBookOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Add Book
        </Button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="flex gap-4">
        <Input
          placeholder="Search by title or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr className="text-left">
              <th className="p-3">Title</th>
              <th className="p-3">Author</th>
              <th className="p-3">Category</th>
              <th className="p-3">Availability</th>
              <th className="p-3">Shelf</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="p-6 text-center text-gray-500"
                >
                  No books found
                </td>
              </tr>
            ) : (
              filteredBooks.map((book) => (
                <tr key={book.id} className="border-b last:border-none">
                  <td className="p-3 font-medium">{book.title}</td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">{book.category}</td>
                  <td className="p-3">
                    {book.availableCopies}/{book.totalCopies}
                  </td>
                  <td className="p-3">{book.shelf}</td>
                  <td className="p-3 space-x-2">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => handleEditClick(book)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => handleDeleteBook(book.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= ADD BOOK MODAL ================= */}
      <AddBookModal
        isOpen={isAddBookOpen}
        onClose={() => setIsAddBookOpen(false)}
        onAddBook={handleAddBook}
      />

      {/* ================= EDIT BOOK MODAL ================= */}
      <EditBookModal
        isOpen={isEditBookOpen}
        book={selectedBook}
        onClose={() => setIsEditBookOpen(false)}
        onUpdateBook={handleUpdateBook}
      />
    </div>
  );
}
