const mongoose = require('mongoose');

// Store authenticated user information
const userSchema = new mongoose.Schema({
    provider: String,
    providerId: String,
    name: String
});

// Prevent duplicate accounts from the same provider
userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);