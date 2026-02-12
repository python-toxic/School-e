import { useState, useEffect } from "react";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs.jsx";
import { Badge } from "../../components/ui/badge.jsx";
import { toast } from "react-hot-toast";
import AddBookModal from "../../components/library/AddBookModal.jsx";
import EditBookModal from "../../components/library/EditBookModal.jsx";
import {
  getBooks,
  deleteBook,
  getTransactions,
  updateTransactionStatus
} from "../../services/libraryService.js";

export default function AdminLibraryPage() {
  const [activeTab, setActiveTab] = useState("books");

  // Books State
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingBooks, setLoadingBooks] = useState(false);
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [isEditBookOpen, setIsEditBookOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Transactions State
  const [transactions, setTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);

  useEffect(() => {
    if (activeTab === "books") fetchBooks();
    if (activeTab === "transactions") fetchTransactions();
  }, [activeTab]);

  /* ================= BOOKS LOGIC ================= */
  const fetchBooks = async () => {
    try {
      setLoadingBooks(true);
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error("Failed to fetch books", error);
      toast.error("Failed to load books");
    } finally {
      setLoadingBooks(false);
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await deleteBook(id);
        setBooks((prev) => prev.filter((book) => book._id !== id));
        toast.success("Book deleted");
      } catch (error) {
        toast.error("Failed to delete book");
      }
    }
  };

  /* ================= TRANSACTIONS LOGIC ================= */
  const fetchTransactions = async () => {
    console.log("Fetching transactions...");
    try {
      setLoadingTransactions(true);
      const data = await getTransactions();
      console.log("Transactions fetched:", data);
      setTransactions(data);
    } catch (error) {
      console.error("Fetch transactions failed:", error);
      toast.error("Failed to load transactions");
    } finally {
      setLoadingTransactions(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    console.log(`Updating transaction ${id} to ${newStatus}`);
    try {
      await updateTransactionStatus(id, newStatus);
      toast.success(`Request ${newStatus}`);
      fetchTransactions(); // Refresh
    } catch (error) {
      console.error("Update status failed:", error);
      toast.error(error.message || "Update failed");
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Library Management 📚</h1>
      </div>

      {/* ================= TABS NAVIGATION ================= */}
      <div className="flex gap-4 border-b">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'books' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('books')}
        >
          Books Inventory
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'transactions' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('transactions')}
        >
          Issue & Requests
        </button>
      </div>

      {/* ================= BOOKS CONTENT ================= */}
      {activeTab === 'books' && (
        <div className="space-y-4 mt-4">
          <div className="flex justify-between gap-4">
            <Input
              placeholder="Search by title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
            <Button onClick={() => setIsAddBookOpen(true)} className="bg-blue-600">
              Add Book
            </Button>
          </div>

          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-3 text-left font-medium">Title</th>
                  <th className="p-3 text-left font-medium">Author</th>
                  <th className="p-3 text-left font-medium">Category</th>
                  <th className="p-3 text-left font-medium">Copies (Avail/Total)</th>
                  <th className="p-3 text-left font-medium">Location</th>
                  <th className="p-3 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loadingBooks ? (
                  <tr><td colSpan="6" className="p-4 text-center">Loading...</td></tr>
                ) : filteredBooks.length === 0 ? (
                  <tr><td colSpan="6" className="p-4 text-center text-muted-foreground">No books found</td></tr>
                ) : (
                  filteredBooks.map((book) => (
                    <tr key={book._id} className="hover:bg-gray-50/50">
                      <td className="p-3 font-medium">{book.title}</td>
                      <td className="p-3 text-gray-600">{book.author}</td>
                      <td className="p-3"><Badge variant="outline">{book.category}</Badge></td>
                      <td className="p-3">
                        <span className={book.availableCopies === 0 ? "text-red-500 font-bold" : "text-green-600 font-bold"}>
                          {book.availableCopies}
                        </span>
                        <span className="text-gray-400 mx-1">/</span>
                        {book.totalCopies}
                      </td>
                      <td className="p-3 text-gray-600">{book.location}</td>
                      <td className="p-3 flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => { setSelectedBook(book); setIsEditBookOpen(true); }}>Edit</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeleteBook(book._id)}>Delete</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TRANSACTIONS CONTENT ================= */}
      {activeTab === 'transactions' && (
        <div className="space-y-4 mt-4">
          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-3 text-left font-medium">Book</th>
                  <th className="p-3 text-left font-medium">Student</th>
                  <th className="p-3 text-left font-medium">Date (Issue/Req)</th>
                  <th className="p-3 text-left font-medium">Due Date</th>
                  <th className="p-3 text-left font-medium">Status</th>
                  <th className="p-3 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loadingTransactions ? (
                  <tr><td colSpan="6" className="p-4 text-center">Loading...</td></tr>
                ) : transactions.length === 0 ? (
                  <tr><td colSpan="6" className="p-4 text-center text-muted-foreground">No transactions found</td></tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t._id} className="hover:bg-gray-50/50">
                      <td className="p-3">
                        <div className="font-medium">{t.book?.title || "Unknown Book"}</div>
                        <div className="text-xs text-gray-500">ISBN: {t.book?.isbn}</div>
                      </td>
                      <td className="p-3">
                        <div className="font-medium">{t.student?.name || "Unknown"}</div>
                        <div className="text-xs text-gray-500">{t.student?.class} - {t.student?.section} ({t.student?.rollNoClass})</div>
                      </td>
                      <td className="p-3 text-gray-600">
                        {new Date(t.issueDate).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-gray-600">
                        {new Date(t.dueDate).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <Badge variant={
                          t.status === 'Issued' ? 'default' :
                            t.status === 'Pending' ? 'secondary' :
                              t.status === 'Returned' ? 'outline' : 'destructive'
                        }>
                          {t.status}
                        </Badge>
                      </td>
                      <td className="p-3 flex gap-2">
                        {t.status === 'Pending' && (
                          <>
                            <button
                              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm mr-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStatusUpdate(t._id, 'Issued');
                              }}
                            >
                              Approve
                            </button>
                            <button
                              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStatusUpdate(t._id, 'Rejected');
                              }}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {t.status === 'Issued' && (
                          <Button size="sm" variant="outline" className="border-blue-200 hover:bg-blue-50 text-blue-700 h-8" onClick={() => handleStatusUpdate(t._id, 'Returned')}>Mark Valid Return</Button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      {isAddBookOpen && (
        <AddBookModal
          isOpen={isAddBookOpen}
          onClose={() => setIsAddBookOpen(false)}
          onSuccess={() => { setIsAddBookOpen(false); fetchBooks(); }}
        />
      )}

      {isEditBookOpen && selectedBook && (
        <EditBookModal
          isOpen={isEditBookOpen}
          book={selectedBook}
          onClose={() => { setIsEditBookOpen(false); setSelectedBook(null); }}
          onSuccess={() => { setIsEditBookOpen(false); setSelectedBook(null); fetchBooks(); }}
        />
      )}
    </div>
  );
}
