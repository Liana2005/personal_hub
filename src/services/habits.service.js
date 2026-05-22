const {
    getAllHabits,
    addHabit,
    removeHabit,
    updateHabitById
} = require("../models/habit.model");

const getHabits = () => {
    return getAllHabits();
};

const createHabit = (data) => {
    const habit = {
        id: Date.now(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    addHabit(habit);

    return habit;
};

const deleteHabit = (id) => {
    return removeHabit(id);
};

const updateHabit = (id, data) => {
    return updateHabitById(id, {
        ...data,
        updatedAt: new Date()
    });
};

module.exports = {
    getHabits,
    createHabit,
    deleteHabit,
    updateHabit
};