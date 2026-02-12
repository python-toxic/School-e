import Book from "../models/Book.js";
import LibraryTransaction from "../models/LibraryTransaction.js";
import Student from "../models/Students.js";

// @desc    Get all books
// @route   GET /api/library/books
// @access  Private
export const getBooks = async (req, res) => {
  try {
    const { search } = req.query;
    console.log("Fetching books with search:", search); // Debug log
    let query = {};
    if (search) {
        query = {
            $or: [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } }
            ]
        };
    }
    const books = await Book.find(query).sort({ title: 1 });
    console.log(`Found ${books.length} books`); // Debug log
    res.json(books);
  } catch (error) {
    console.error("Error in getBooks:", error); // Debug log
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get issued books for logged-in student
// @route   GET /api/library/my-books
export const getMyIssuedBooks = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }

        const transactions = await LibraryTransaction.find({ 
            student: student._id,
            status: { $in: ["Issued", "Overdue", "Pending"] }
        }).populate("book");

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// @desc    Request a book (Student)
// @route   POST /api/library/request
export const requestBook = async (req, res) => {
    try {
        const { bookId } = req.body;
        const student = await Student.findOne({ user: req.user._id });
        
        if (!student) return res.status(404).json({ message: "Student not found" });

        const book = await Book.findById(bookId);
        if (!book) return res.status(404).json({ message: "Book not found" });

        if (book.availableCopies < 1) {
            return res.status(400).json({ message: "Book not available" });
        }

        // Check if already requested/issued
        const existing = await LibraryTransaction.findOne({
            student: student._id,
            book: bookId,
            status: { $in: ["Issued", "Pending", "Overdue"] }
        });

        if (existing) {
            return res.status(400).json({ message: "You have already requested or issued this book" });
        }

        // Create pending transaction
        const transaction = await LibraryTransaction.create({
            student: student._id,
            book: bookId,
            issueDate: new Date(),
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days default
            status: "Pending" // Librarian needs to approve
        });

        res.status(201).json(transaction);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new book
// @route   POST /api/library/books
// @access  Private/Admin
export const createBook = async (req, res) => {
  try {
    const { title, author, isbn, category, totalCopies, location } = req.body;

    const bookExists = await Book.findOne({ isbn });
    if (bookExists) {
      return res.status(400).json({ message: "Book with this ISBN already exists" });
    }

    const book = new Book({
      title,
      author,
      isbn,
      category,
      totalCopies,
      availableCopies: totalCopies, // Initially all copies are available
      location
    });

    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Update a book
// @route   PUT /api/library/books/:id
// @access  Private/Admin
export const updateBook = async (req, res) => {
  try {
    const { title, author, category, totalCopies, location } = req.body;
    const book = await Book.findById(req.params.id);

    if (book) {
      // Adjust available copies if total copies changed
      const copyDifference = parseInt(totalCopies) - book.totalCopies;
      
      book.title = title || book.title;
      book.author = author || book.author;
      book.category = category || book.category;
      book.totalCopies = parseInt(totalCopies) || book.totalCopies;
      book.availableCopies = book.availableCopies + copyDifference;
      book.location = location || book.location;

      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/library/books/:id
// @access  Private/Admin
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      await Book.deleteOne({ _id: req.params.id }); 
      res.json({ message: "Book removed" });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
// @desc    Get all transactions (Admin)
// @route   GET /api/library/transactions
export const getAllTransactions = async (req, res) => {
    try {
        const transactions = await LibraryTransaction.find()
            .populate("student", "name rollNoClass class section")
            .populate("book", "title author isbn availableCopies")
            .sort({ createdAt: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// @desc    Update transaction status (Issue/Return)
// @route   PUT /api/library/transactions/:id
export const updateTransactionStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const transaction = await LibraryTransaction.findById(req.params.id).populate("book");

        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        const book = await Book.findById(transaction.book._id);
        if (!book) {
             return res.status(404).json({ message: "Book record not found" });
        }

        // Handle Status Changes
        if (status === "Issued" && transaction.status === "Pending") {
            if (book.availableCopies < 1) {
                return res.status(400).json({ message: "No copies available to issue" });
            }
            book.availableCopies -= 1;
            await book.save();
            transaction.issueDate = new Date(); // Reset issue date to actual issue time
            transaction.dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
        } else if (status === "Returned" && (transaction.status === "Issued" || transaction.status === "Overdue")) {
            book.availableCopies += 1;
            await book.save();
            transaction.returnDate = new Date();
        } else if (status === "Rejected" && transaction.status === "Pending") {
            // Just update status, no book count change
        } else if (status === transaction.status) {
            return res.json(transaction); // No change
        } else {
            // Invalid transition (e.g. Issued -> Pending)
             return res.status(400).json({ message: `Invalid status transition from ${transaction.status} to ${status}` });
        }

        transaction.status = status;
        const updatedTransaction = await transaction.save();
        res.json(updatedTransaction);

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
