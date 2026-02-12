import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import BookCard from "../../components/library/LibraryCard.jsx";
import LibrarySearch from "../../components/library/LibrarySearch.jsx";
import MyIssuedBooks from "../../components/library/MyIssuedBook.jsx";

export default function StudentLibraryPage() {
  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLibraryData();
  }, [search]); // Re-fetch on search change with debounce potentially, but simpler here

  const fetchLibraryData = async () => {
    try {
      const userStr = localStorage.getItem("user");
      const token = userStr ? JSON.parse(userStr).token : null;
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // Fetch books and issued books in parallel
      const [booksRes, issuedRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/library/books?search=${search}`, config),
        axios.get("http://localhost:5000/api/library/my-books", config)
      ]);

      setBooks(booksRes.data);
      // Map API response to Component format if needed, or update component
      // Assuming component expects array of books.
      // API returns transaction objects for issued books. Component might need book details.
      // Let's modify component or map here.
      setIssuedBooks(issuedRes.data.map(t => ({
        ...t.book,
        issueDate: t.issueDate,
        dueDate: t.dueDate,
        status: t.status,
        transactionId: t._id
      })));

    } catch (error) {
      console.error("Error fetching library data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async (book) => {
    try {
      const userStr = localStorage.getItem("user");
      const token = userStr ? JSON.parse(userStr).token : null;

      await axios.post("http://localhost:5000/api/library/request",
        { bookId: book._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(`Request sent for "${book.title}"`);
      fetchLibraryData(); // Refresh

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to Request Book");
    }
  };

  if (loading && books.length === 0) return <div className="p-6">Loading Library...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Library 📚</h1>

      <LibrarySearch search={search} setSearch={setSearch} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.length > 0 ? (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onBorrow={handleBorrow}
            />
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500 py-10">No books found.</p>
        )}
      </div>

      <MyIssuedBooks issuedBooks={issuedBooks} />
    </div>
  );
}
