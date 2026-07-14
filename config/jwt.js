const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = (users) => {
    try {
        return jwt.sign(
            {
                email: users.email,
                name: users.name,
                role: users.role
            },

            process.env.jwt_SECRET,
            {
                expiresIn: "1d",
            });
    } catch (error) {
        console.error(error)
    }
};

module.exports = generateToken;

