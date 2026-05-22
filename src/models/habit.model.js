const habits = [];

const getAllHabits = () => {
    return habits;
};

const addHabit = (habit) => {
    habits.push(habit);
};

const removeHabit = (id) => {
    const habitIndex = habits.findIndex(
        habit => habit.id === id
    );

    if (habitIndex === -1) {
        return false;
    }

    habits.splice(habitIndex, 1);

    return true;
};

const updateHabitById = (id, updatedData) => {
    const habitIndex = habits.findIndex(
        habit => habit.id === id
    );

    if (habitIndex === -1) {
        return null;
    }

    habits[habitIndex] = {
        ...habits[habitIndex],
        ...updatedData
    };

    return habits[habitIndex];
};

module.exports = {
    getAllHabits,
    addHabit,
    removeHabit,
    updateHabitById
};