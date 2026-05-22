const books = [];

const getAllBooks = () => {
    return books;
};

const addBook = (book) => {
    books.push(book);
};

const removeBook = (id) => {
    const bookIndex = books.findIndex(
        book => book.id === id
    );

    if (bookIndex === -1) {
        return false;
    }

    books.splice(bookIndex, 1);

    return true;
};

const updateBookById = (id, updatedData) => {
    const bookIndex = books.findIndex(
        book => book.id === id
    );

    if (bookIndex === -1) {
        return null;
    }

    books[bookIndex] = {
        ...books[bookIndex],
        ...updatedData
    };

    return books[bookIndex];
};

module.exports = {
    getAllBooks,
    addBook,
    removeBook,
    updateBookById
};