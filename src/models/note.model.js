const notes = [];

const getAllNotes = () => notes;

const addNote = (note) => {
    notes.push(note);
};

const removeNote = (id) => {
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return false;

    notes.splice(index, 1);
    return true;
};

const updateNoteById = (id, data) => {
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) return null;

    notes[index] = {
        ...notes[index],
        ...data
    };

    return notes[index];
};

module.exports = {
    getAllNotes,
    addNote,
    removeNote,
    updateNoteById
};