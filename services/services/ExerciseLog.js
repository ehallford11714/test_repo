const User = require('../models/User'); // Mock user model
const HealthMetric = require('../models/HealthMetric'); // Mock health metric model

class ExerciseLog {
    constructor() {
        this.logs = [];
    }

    // Add a new exercise log entry
    addExercise(userId, exerciseType, duration, caloriesBurned) {
        const user = User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        const logEntry = {
            userId: userId,
            exerciseType: exerciseType,
            duration: duration, // in minutes
            caloriesBurned: caloriesBurned,
            date: new Date()
        };

        this.logs.push(logEntry);
        this.updateHealthMetrics(userId, duration, caloriesBurned);
        return logEntry;
    }

    // Get all exercise logs for a user
    getExerciseLogs(userId) {
        return this.logs.filter(log => log.userId === userId);
    }

    // Update health metrics based on exercise
    updateHealthMetrics(userId, duration, caloriesBurned) {
        const userHealthMetric = HealthMetric.findByUserId(userId);
        if (userHealthMetric) {
            userHealthMetric.totalDuration += duration;
            userHealthMetric.totalCalories += caloriesBurned;
            userHealthMetric.save(); // Assuming save is a valid method to update the health metric
        } else {
            throw new Error('Health metrics not found for user');
        }
    }
}

module.exports = new ExerciseLog();