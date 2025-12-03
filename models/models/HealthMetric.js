const mongoose = require('mongoose');
const User = require('./User'); // Import User model

// Define the HealthMetric schema
const healthMetricSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    weight: {
        type: Number,
        required: false // Weight might not be recorded every day
    },
    heartRate: {
        type: Number,
        required: false // Heart rate measurement
    },
    steps: {
        type: Number,
        required: false // Steps tracked during the day
    },
    calorieIntake: {
        type: Number,
        required: false // Daily calorie intake
    },
    date: {
        type: Date,
        default: Date.now // Date of the metric entry
    }
}, { timestamps: true }); // Automatically add createdAt and updatedAt timestamps

// Create the HealthMetric model
const HealthMetric = mongoose.model('HealthMetric', healthMetricSchema);

// Export the model for use in other parts of the application
module.exports = HealthMetric;