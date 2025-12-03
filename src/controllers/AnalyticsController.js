const User = require('../models/User');
const HealthMetric = require('../models/HealthMetric');
const { getNutritionInsights } = require('../services/NutritionTracker');
const { getExerciseLogInsights } = require('../services/ExerciseLog');
const { getSleepInsights } = require('../services/SleepTracker');
const Goal = require('../models/Goal');

class AnalyticsController {
    // Method to get overall health analytics for a user
    static async getUserAnalytics(req, res) {
        const userId = req.params.userId;
        try {
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }

            // Fetch health metrics for the user
            const healthMetrics = await HealthMetric.find({ userId: userId });

            // Generate insights
            const nutritionInsights = getNutritionInsights(userId);
            const exerciseInsights = getExerciseLogInsights(userId);
            const sleepInsights = getSleepInsights(userId);

            // Combine all insights into a comprehensive analytics report
            const analyticsReport = {
                userId: user._id,
                nutritionInsights,
                exerciseInsights,
                sleepInsights,
                healthMetrics,
                goals: await Goal.find({ userId: userId })
            };

            return res.status(200).json(analyticsReport);
        } catch (error) {
            console.error('Error getting user analytics:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
}

module.exports = AnalyticsController;