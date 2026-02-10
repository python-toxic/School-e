import Book from "../models/Book.js";

// @desc    Get all books
// @route   GET /api/library/books
// @access  Private
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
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
