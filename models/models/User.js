const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Define user schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profile: {
        firstName: { type: String },
        lastName: { type: String },
        age: { type: Number },
        gender: { type: String }
    },
}, { timestamps: true });

// Hash password before saving users
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Method to authenticate user
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Method to generate JWT token
userSchema.methods.generateAuthToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

// Compile model from schema
const User = mongoose.model('User', userSchema);

// User registration function
User.register = async function (userData) {
    const user = new User(userData);
    await user.save();
    return user;
};

// User authentication function
User.authenticate = async function (username, password) {
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
        throw new Error('Invalid username or password');
    }
    return user;
};

module.exports = User;