const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;
const hash = async (value) => {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    return await bcrypt.hash(value, salt);
};


const compareHash = async (value, hashedValue) => {
    return await bcrypt.compare(value, hashedValue);
};

module.exports = {
    hash,
    compareHash
};