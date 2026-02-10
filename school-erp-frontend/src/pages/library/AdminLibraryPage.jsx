import { useState, useEffect } from "react";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import AddBookModal from "../../components/library/AddBookModal.jsx";
import EditBookModal from "../../components/library/EditBookModal.jsx";
import { getBooks, deleteBook } from "../../services/libraryService.js";

export default function AdminLibraryPage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Add Book Modal
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);

  // Edit Book Modal
  const [isEditBookOpen, setIsEditBookOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error("Failed to fetch books", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= HANDLERS ================= */

  const handleAddSuccess = () => {
    fetchBooks();
    setIsAddBookOpen(false);
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setIsEditBookOpen(true);
  };

  const handleUpdateSuccess = () => {
    fetchBooks();
    setIsEditBookOpen(false);
    setSelectedBook(null);
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook(id);
        setBooks((prev) => prev.filter((book) => book._id !== id));
      } catch (error) {
        console.error("Failed to delete book", error);
        alert("Failed to delete book");
      }
    }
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
              <th className="p-3">Location</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">Loading books...</td>
              </tr>
            ) : filteredBooks.length === 0 ? (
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
                <tr key={book._id} className="border-b last:border-none hover:bg-gray-50">
                  <td className="p-3 font-medium">{book.title}</td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">{book.category}</td>
                  <td className="p-3">
                    {book.availableCopies}/{book.totalCopies}
                  </td>
                  <td className="p-3">{book.location}</td>
                  <td className="p-3 space-x-2">
                    <button
                      className="text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-xs transition-colors"
                      onClick={() => handleEditClick(book)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
                      onClick={() => handleDeleteBook(book._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= ADD BOOK MODAL ================= */}
      {isAddBookOpen && (
        <AddBookModal
          isOpen={isAddBookOpen}
          onClose={() => setIsAddBookOpen(false)}
          onSuccess={handleAddSuccess}
        />
      )}

      {/* ================= EDIT BOOK MODAL ================= */}
      {isEditBookOpen && selectedBook && (
        <EditBookModal
          isOpen={isEditBookOpen}
          book={selectedBook}
          onClose={() => {
            setIsEditBookOpen(false);
            setSelectedBook(null);
          }}
          onSuccess={handleUpdateSuccess}
        />
      )}
    </div>
  );
}
