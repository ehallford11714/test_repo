const express = require('express');
const HealthMetric = require('../models/HealthMetric');
const User = require('../models/User');
const NutritionTracker = require('../services/NutritionTracker');
const ExerciseLog = require('../services/ExerciseLog');
const SleepTracker = require('../services/SleepTracker');
const Goal = require('../models/Goal');
const AnalyticsController = require('../controllers/AnalyticsController');

const router = express.Router();

// Middleware to check for authenticated user
function checkAuth(req, res, next) {
    // Assume we have some way to check user authentication
    const userId = req.user.id;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    req.userId = userId;
    next();
}

// 1. Get health metrics for the logged-in user
router.get('/', checkAuth, async (req, res) => {
    try {
        const metrics = await HealthMetric.find({ userId: req.userId });
        return res.json(metrics);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

// 2. Add a new health metric
router.post('/', checkAuth, async (req, res) => {
    const { type, value, date } = req.body;
    try {
        const newMetric = new HealthMetric({
            userId: req.userId,
            type,
            value,
            date
        });
        await newMetric.save();
        return res.status(201).json(newMetric);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

// 3. Update an existing health metric
router.put('/:id', checkAuth, async (req, res) => {
    const { type, value, date } = req.body;
    try {
        const updatedMetric = await HealthMetric.findByIdAndUpdate(req.params.id, { type, value, date }, { new: true });
        if (!updatedMetric) {
            return res.status(404).json({ message: 'Metric not found' });
        }
        return res.json(updatedMetric);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

// 4. Delete a health metric
router.delete('/:id', checkAuth, async (req, res) => {
    try {
        const deletedMetric = await HealthMetric.findByIdAndDelete(req.params.id);
        if (!deletedMetric) {
            return res.status(404).json({ message: 'Metric not found' });
        }
        return res.json({ message: 'Metric deleted successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

// 5. Analyze health metrics
router.get('/analytics', checkAuth, async (req, res) => {
    try {
        const analysis = await AnalyticsController.analyzeUserMetrics(req.userId);
        return res.json(analysis);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

module.exports = router;