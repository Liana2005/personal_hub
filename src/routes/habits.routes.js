const express = require("express");

const {
    getHabits,
    createHabit,
    deleteHabit,
    updateHabit
} = require("../controllers/habits.controller");

const router = express.Router();

router.get("/", getHabits);

router.post("/", createHabit);

router.delete("/:id", deleteHabit);

router.put("/:id", updateHabit);

module.exports = router;