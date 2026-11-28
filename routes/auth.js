const express = require('express');
const router = express.Router();
const passport = require('passport');

// Display login page
router.get('/login', function(req, res) {
    res.render('login', { title: 'Login' });
});

// Google login
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

// Google callback
router.get('/google/callback', passport.authenticate('google', {
    failureRedirect: '/auth/login'
}), function(req, res) {
    res.redirect('/assignments');
});

// GitHub login
router.get('/github', passport.authenticate('github'));

// GitHub callback
router.get('/github/callback', passport.authenticate('github', {
    failureRedirect: '/auth/login'
}), function(req, res) {
    res.redirect('/assignments');
});

// Logout
router.post('/logout', function(req, res, next) {
    req.logout(function(error) {
        if (error) {
            return next(error);
        }
        res.redirect('/');
    });
});

module.exports = router;