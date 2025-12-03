const User = require('../models/User'); // User model
const HealthMetric = require('../models/HealthMetric'); // HealthMetric model
const Goal = require('../models/Goal'); // Goal model
const NutritionTracker = require('./NutritionTracker'); // Nutrition Tracker service
const ExerciseLog = require('./ExerciseLog'); // Exercise Log service
const SleepTracker = require('./SleepTracker'); // Sleep Tracker service

class NotificationService {
    constructor() {
        // Initialize any properties if needed
    }

    async sendNotification(userId, message) {
        // Mockup of sending notification (e.g., push notification, email, etc.)
        console.log(`Notification to ${userId}: ${message}`);
        // In a production app, integrate with a real notification service (e.g., Firebase, SendGrid)
    }

    async remindToLogMetrics(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        const metricsToLog = ['Nutrition', 'Exercise', 'Sleep'];
        const message = `Hi ${user.name}, remember to log your ${metricsToLog.join(', ')} metrics today!`;
        await this.sendNotification(userId, message);
    }

    async remindAboutGoals(userId) {
        const goals = await Goal.find({ userId });
        if (!goals || goals.length === 0) {
            throw new Error('No goals found for user');
        }
        const goalMessages = goals.map(goal => `Don't forget to work on your goal: ${goal.description}`);
        const message = goalMessages.join('\n');
        await this.sendNotification(userId, message);
    }

    async scheduleNotifications(userId) {
        // Schedule reminders to log metrics and review goals
        await this.remindToLogMetrics(userId);
        await this.remindAboutGoals(userId);
    }
}

module.exports = new NotificationService();
