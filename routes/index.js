var express = require('express');
var router = express.Router();

// Display the CampusTask homepage
router.get('/', function(req, res, next) {
    res.render('index', { title: 'Home' });
});

module.exports = router;