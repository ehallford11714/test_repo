const User = require('../models/User');
const HealthMetric = require('../models/HealthMetric');
const { getUserProfile } = require('../controllers/AnalyticsController');
const NutritionTracker = require('../services/NutritionTracker');
const ExerciseLog = require('../services/ExerciseLog');
const SleepTracker = require('../services/SleepTracker');
const Goal = require('../models/Goal');

const UIComponents = {
  async createUserProfileComponent(userId) {
    try {
      const user = await User.findById(userId);
      const profile = await getUserProfile(userId);
      return `
        <div class="user-profile">
          <h1>${user.name}</h1>
          <p>Age: ${user.age}</p>
          <p>Email: ${user.email}</p>
          <h2>Health Metrics</h2>
          ${this.createHealthMetricsComponent(userId)}
        </div>
      `;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return '<p>Error loading user profile</p>';
    }
  },

  async createHealthMetricsComponent(userId) {
    try {
      const metrics = await HealthMetric.find({ userId: userId });
      return metrics.map(metric => `
        <div class="metric">
          <h3>${metric.type}</h3>
          <p>Value: ${metric.value}</p>
          <p>Date: ${metric.date}</p>
        </div>
      `).join('');
    } catch (error) {
      console.error('Error fetching health metrics:', error);
      return '<p>Error loading health metrics</p>';
    }
  },

  async createNutritionSummary(userId) {
    try {
      const nutritionData = await NutritionTracker.getNutritionData(userId);
      return `
        <div class="nutrition-summary">
          <h2>Nutrition Summary</h2>
          <p>Calories Consumed: ${nutritionData.calories}</p>
          <p>Protein: ${nutritionData.protein}</p>
          <p>Carbs: ${nutritionData.carbs}</p>
          <p>Fats: ${nutritionData.fats}</p>
        </div>
      `;
    } catch (error) {
      console.error('Error fetching nutrition data:', error);
      return '<p>Error loading nutrition summary</p>';
    }
  },

  async createExerciseLogComponent(userId) {
    try {
      const exerciseLogs = await ExerciseLog.getUserExerciseLogs(userId);
      return exerciseLogs.map(log => `
        <div class="exercise-log">
          <h3>${log.activity}</h3>
          <p>Duration: ${log.duration} mins</p>
          <p>Date: ${log.date}</p>
        </div>
      `).join('');
    } catch (error) {
      console.error('Error fetching exercise logs:', error);
      return '<p>Error loading exercise logs</p>';
    }
  },

  async createSleepLogComponent(userId) {
    try {
      const sleepData = await SleepTracker.getUserSleepData(userId);
      return `
        <div class="sleep-log">
          <h2>Sleep Log</h2>
          <p>Total Hours Slept: ${sleepData.totalHours}</p>
          <p>Quality of Sleep: ${sleepData.quality}</p>
        </div>
      `;
    } catch (error) {
      console.error('Error fetching sleep data:', error);
      return '<p>Error loading sleep log</p>';
    }
  },

  async createGoalsComponent(userId) {
    try {
      const goals = await Goal.find({ userId: userId });
      return goals.map(goal => `
        <div class="goal">
          <h3>${goal.title}</h3>
          <p>Status: ${goal.completed ? 'Completed' : 'In Progress'}</p>
        </div>
      `).join('');
    } catch (error) {
      console.error('Error fetching goals:', error);
      return '<p>Error loading goals</p>';
    }
  }
};

module.exports = UIComponents;