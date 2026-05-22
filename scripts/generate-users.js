const { hash } = require("../utils/hash");
const { createUser } = require("../models/users");

const generateUsers = async () => {
    const users = [
        { username: "alice", password: "123456" },
        { username: "bob", password: "password" },
        { username: "john", password: "john123" },
        { username: "emma", password: "emma123" },
        { username: "mike", password: "mike123" }
    ];

    for (let i = 0; i < users.length; i++) {
        const hashedPassword = await hash(users[i].password);

        const newUser = {
            id: Date.now() + i,
            username: users[i].username,
            password: hashedPassword,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        createUser(newUser);
    }

    console.log("Users generated successfully");
};

generateUsers();