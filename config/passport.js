const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

// Find an existing user or create a new user
async function verifyUser(accessToken, refreshToken, profile, done) {
    try {
        let user = await User.findOne({
            provider: profile.provider,
            providerId: profile.id
        });

        if (!user) {
            user = await User.create({
                provider: profile.provider,
                providerId: profile.id,
                name: profile.displayName || profile.username
            });
        }

        return done(null, user);
    } catch (error) {
        return done(error);
    }
}

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
}, verifyUser));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
}, verifyUser));

// Save user ID in the session
passport.serializeUser(function(user, done) {
    done(null, user.id);
});

// Retrieve the logged-in user
passport.deserializeUser(async function(id, done) {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error);
    }
});

module.exports = passport;