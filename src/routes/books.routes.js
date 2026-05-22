const express = require("express");

const {
    getBooks,
    createBook,
    deleteBook,
    updateBook
} = require("../controllers/books.controller");

const router = express.Router();

router.get("/", getBooks);

router.post("/", createBook);

router.delete("/:id", deleteBook);

router.put("/:id", updateBook);

module.exports = router;