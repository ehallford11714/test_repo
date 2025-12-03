const User = require('../models/User'); // User model
const HealthMetric = require('../models/HealthMetric'); // Health metric model

class SleepTracker {
    constructor(userId) {
        this.userId = userId;
    }

    // Record sleep data
    async recordSleep(sleepData) {
        try {
            const user = await User.findById(this.userId);
            if (!user) {
                throw new Error('User not found');
            }

            const healthMetric = new HealthMetric({
                userId: this.userId,
                sleepDuration: sleepData.duration, // Duration in hours
                sleepQuality: sleepData.quality, // Quality as a number 1-10
                date: sleepData.date || new Date() // Date of the sleep record
            });
            await healthMetric.save();
            return healthMetric;
        } catch (error) {
            console.error('Error recording sleep data:', error);
            throw error;
        }
    }

    // Get sleep analysis
    async getSleepAnalysis(startDate, endDate) {
        try {
            const sleepData = await HealthMetric.find({
                userId: this.userId,
                date: { $gte: new Date(startDate), $lte: new Date(endDate) }
            }).sort({ date: 1 }); // Sort by date ascending

            // Calculate average sleep quality and total sleep duration
            const totalSleep = sleepData.reduce((total, metric) => total + metric.sleepDuration, 0);
            const averageQuality = sleepData.reduce((total, metric) => total + metric.sleepQuality, 0) / sleepData.length;

            return {
                totalSleep, // Total sleep duration
                averageQuality // Average sleep quality
            };
        } catch (error) {
            console.error('Error retrieving sleep analysis:', error);
            throw error;
        }
    }

    // Get last night's sleep data
    async getLastNightSleep() {
        try {
            const lastNight = new Date();
            lastNight.setHours(0, 0, 0, 0);
            const today = new Date();

            const sleepData = await HealthMetric.findOne({
                userId: this.userId,
                date: {
                    $gte: lastNight,
                    $lt: today
                }
            }).sort({ date: -1 }); // Get the latest entry

            return sleepData;
        } catch (error) {
            console.error('Error retrieving last night sleep data:', error);
            throw error;
        }
    }
}

module.exports = SleepTracker;
