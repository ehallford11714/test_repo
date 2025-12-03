const jwt = require('jsonwebtoken'); // Importing JWT for token verification
const User = require('../models/User'); // Importing User model

// Middleware function to protect routes
const authenticateUser = async (req, res, next) => {
    try {
        // Get the token from the request headers
        const token = req.headers['authorization'] && req.headers['authorization'].startsWith('Bearer')
            ? req.headers['authorization'].split(' ')[1]
            : null;

        // If no token, send unauthorized response
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized access' });
        }

        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user associated with the token's user ID
        const user = await User.findById(decoded.id);

        // If the user does not exist, send unauthorized response
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized access' });
        }

        // Attach the user to the request object
        req.user = user;

        // Call next middleware or route handler
        next();
    } catch (error) {
        // Handle errors
        return res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = authenticateUser; // Export the middleware function