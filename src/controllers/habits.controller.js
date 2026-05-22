const {
    getHabitsService,
    createHabitService,
    deleteHabitService,
    updateHabitService
} = require("../services/habits.service");

const getHabits = (req, res) => {
    const habits = getHabitsService();

    res.json(habits);
};

const createHabit = (req, res) => {
    const habit = createHabitService(req.body);

    res.status(201).json(habit);
};

const deleteHabit = (req, res) => {
    const deleted = deleteHabitService(
        parseInt(req.params.id)
    );

    if (!deleted) {
        return res.status(404).json({
            message: "Habit not found"
        });
    }

    res.json({
        message: "Habit deleted successfully"
    });
};

const updateHabit = (req, res) => {
    const updatedHabit = updateHabitService(
        parseInt(req.params.id),
        req.body
    );

    if (!updatedHabit) {
        return res.status(404).json({
            message: "Habit not found"
        });
    }

    res.json(updatedHabit);
};

module.exports = {
    getHabits,
    createHabit,
    deleteHabit,
    updateHabit
};