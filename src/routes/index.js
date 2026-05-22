const express = require("express");

const {
    getAll,
    create,
    remove,
    update
} = require("../controllers/notes.controller");

const router = express.Router();

router.get("/", getAll);
router.post("/", create);
router.delete("/:id", remove);
router.put("/:id", update);

module.exports = router;