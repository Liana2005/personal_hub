const { hash, compareHash } = require("../utils/hash");
const { generateToken } = require("../utils/token");

const users = [];

const register = async (username, password) => {
    const existingUser = users.find(u => u.username === username);

    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await hash(password);

    const user = {
        id: Date.now(),
        username,
        password: hashedPassword
    };

    users.push(user);

    return user;
};

const login = async (username, password) => {
    const user = users.find(u => u.username === username);

    if (!user) {
        throw new Error("User not found");
    }

    const isValid = await compareHash(password, user.password);

    if (!isValid) {
        throw new Error("Invalid credentials");
    }

    const token = generateToken({
        id: user.id,
        username: user.username
    });

    return { user, token };
};

module.exports = {
    register,
    login
};