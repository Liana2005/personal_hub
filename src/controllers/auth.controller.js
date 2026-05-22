const {
    register,
    login
} = require("../services/auth.service");

const validateMiddleware = require("../middlewares/validate.middleware");

const registerUser = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return validateMiddleware(req, res);
    }

    try {
        const user = await register(username, password);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const loginUser = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return validateMiddleware(req, res);
    }

    try {
        const result = await login(username, password);
        res.json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    registerUser,
    loginUser
};