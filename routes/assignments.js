const express = require('express');
const router = express.Router();
const Assignment = require('../models/assignment');
// Check if the user is logged in
function requireLogin(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.redirect('/auth/login');
}

// Display all assignments
router.get('/', async function(req, res, next) {
    try {
        const assignments = await Assignment.find();

        res.render('assignments', {
            title: 'My Assignments',
            assignments: assignments
        });
    } catch (error) {
        next(error);
    }
});
// Delete an assignment from MongoDB
router.post('/delete/:id', requireLogin, async function(req, res, next) {
    try {
        await Assignment.findByIdAndDelete(req.params.id);

        res.redirect('/assignments');
    } catch (error) {
        next(error);
    }
});

module.exports = router;
// Display the edit assignment form
router.get('/edit/:id', requireLogin, async function(req, res, next) {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('edit-assignment', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    } catch (error) {
        next(error);
    }
});

// Update an existing assignment
router.post('/edit/:id', requireLogin, async function(req, res, next) {
    try {
        await Assignment.findByIdAndUpdate(req.params.id, {
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status,
            description: req.body.description
        }, { runValidators: true });

        res.redirect('/assignments');
    } catch (error) {
        next(error);
    }
});
// Display the add assignment form
router.get('/add', requireLogin, function(req, res) {
    res.render('add-assignment', {
        title: 'Add Assignment'
    });
});

// Save a new assignment to MongoDB
router.post('/add', requireLogin, async function(req, res, next) {
    try {
        await Assignment.create({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status,
            description: req.body.description
        });

        res.redirect('/assignments');
    } catch (error) {
        next(error);
    }
});