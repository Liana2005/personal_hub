const notes = [];

const getNotes = () => {
    return notes;
};

const createNote = (data) => {
    const note = {
        id: Date.now(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    notes.push(note);

    return note;
};

const deleteNote = (id) => {
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return false;

    notes.splice(index, 1);
    return true;
};

const updateNote = (id, data) => {
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return null;

    notes[index] = {
        ...notes[index],
        ...data,
        updatedAt: new Date()
    };

    return notes[index];
};

module.exports = {
    getNotes,
    createNote,
    deleteNote,
    updateNote
};