const mongoose = require('mongoose');

// Import models
const User = require('../models/User');
const HealthMetric = require('../models/HealthMetric');
const Goal = require('../models/Goal');

// Database configuration
const dbConfig = {
    HOST: 'localhost',
    PORT: 27017,
    DB: 'health_tracker',
};

const connectDB = async () => {
    try {
        await mongoose.connect(`mongodb://${dbConfig.HOST}:${dbConfig.PORT}/${dbConfig.DB}`, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`Connected to database: ${dbConfig.DB}`);
    } catch (error) {
        console.error(`Database connection error: ${error}`);
        process.exit(1);
    }
};

// Database Schema Setup (if necessary)  
// Here you can define schemas if they are not imported from models.
// For example, you can define schemas for User and HealthMetric if needed.

// Export the connection setup
module.exports = {
    connectDB,
    User,
    HealthMetric,
    Goal
};