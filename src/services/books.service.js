const {
    getAllBooks,
    addBook,
    removeBook,
    updateBookById
} = require("../models/book.model");

const getBooks = () => {
    return getAllBooks();
};

const createBook = (data) => {
    const book = {
        id: Date.now(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    addBook(book);

    return book;
};

const deleteBook = (id) => {
    return removeBook(id);
};

const updateBook = (id, data) => {
    return updateBookById(id, {
        ...data,
        updatedAt: new Date()
    });
};

module.exports = {
    getBooks,
    createBook,
    deleteBook,
    updateBook
};