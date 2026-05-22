const {
    getBooksService,
    createBookService,
    deleteBookService,
    updateBookService
} = require("../services/books.service");

const getBooks = (req, res) => {
    const books = getBooksService();

    res.json(books);
};

const createBook = (req, res) => {
    const book = createBookService(req.body);

    res.status(201).json(book);
};

const deleteBook = (req, res) => {
    const deleted = deleteBookService(
        parseInt(req.params.id)
    );

    if (!deleted) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json({
        message: "Book deleted successfully"
    });
};

const updateBook = (req, res) => {
    const updatedBook = updateBookService(
        parseInt(req.params.id),
        req.body
    );

    if (!updatedBook) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(updatedBook);
};

module.exports = {
    getBooks,
    createBook,
    deleteBook,
    updateBook
};