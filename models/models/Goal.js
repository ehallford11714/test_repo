const User = require('./User'); // Importing the User model
const HealthMetric = require('./HealthMetric'); // Importing the HealthMetric model

class Goal {
    constructor(userId, goalType, targetValue, targetDate) {
        this.userId = userId;
        this.goalType = goalType; // e.g., 'weight', 'steps', 'calories'
        this.targetValue = targetValue; // The target value for the goal
        this.currentValue = 0; // To track current progress
        this.targetDate = targetDate; // When the goal must be achieved
        this.createdAt = new Date(); // When the goal was created
        this.updatedAt = new Date(); // When the goal was last updated
    }

    // Method to update current progress
    updateProgress(currentValue) {
        this.currentValue = currentValue;
        this.updatedAt = new Date(); // Update timestamp
    }

    // Method to check if goal is completed
    isGoalAchieved() {
        return this.currentValue >= this.targetValue;
    }

    // Method to get user associated with the goal
    async getUser() {
        return await User.findById(this.userId);
    }

    // Method to get health metrics if the goal is related to a health metric
    async getHealthMetrics() {
        return await HealthMetric.find({ userId: this.userId, metricType: this.goalType });
    }
}

module.exports = Goal; // Exporting the Goal class

// Example usage:
// const goal = new Goal(userId, 'weight', 75, new Date('2023-12-31'));
// goal.updateProgress(70);
// if (goal.isGoalAchieved()) { /* user achieved their goal */ }