const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

const requireLogin = (req, res, next) => {
    if (!req.session.userId) return res.redirect("/login");
    next();
};

// RENDER FORMS
router.get('/new', userController.renderNewForm);
router.get('/register', userController.renderRegister);
router.get('/login', userController.renderLogin);

// CRUD
router.post('/', userController.createUser);
router.get('/', requireLogin, userController.getUsers);


router.get('/home', requireLogin, (req, res) => {
    res.render('home', { username: req.session.username });
});
router.get('/logout', userController.logoutUser);


// LOGIN & REGISTER
router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);

module.exports = router;
