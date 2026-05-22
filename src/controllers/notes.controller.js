const {
    getNotes,
    createNote,
    deleteNote,
    updateNote
} = require("../services/notes.service");

const notFoundMiddleware = require("../middlewares/notFound.middleware");
const validateMiddleware = require("../middlewares/validate.middleware");

const getAll = (req, res) => {
    res.json(getNotes());
};

const create = (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return validateMiddleware(req, res);
    }

    const note = createNote(req.body);
    res.status(201).json(note);
};

const remove = (req, res) => {
    const id = parseInt(req.params.id);

    const deleted = deleteNote(id);

    if (!deleted) {
        return notFoundMiddleware(req, res);
    }

    res.json({ message: "Note deleted" });
};

const update = (req, res) => {
    const id = parseInt(req.params.id);

    const updated = updateNote(id, req.body);

    if (!updated) {
        return notFoundMiddleware(req, res);
    }

    res.json(updated);
};

module.exports = {
    getAll,
    create,
    remove,
    update
};