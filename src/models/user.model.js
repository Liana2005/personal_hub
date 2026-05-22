const users = [];

const getUserByUsername = (username) => {
    return users.find(u => u.username === username);
};

const getUserById = (id) => {
    return users.find(u => u.id === id);
};

const createUser = (user) => {
    users.push(user);
    return user;
};

module.exports = {
    getUserByUsername,
    getUserById,
    createUser
};