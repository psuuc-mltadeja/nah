const User = require('../models/user');
const UserAccount = require('../models/useraccounts');
const bcrypt = require('bcrypt');

module.exports = {

    // Render Create Form
    renderNewForm(req, res) {
        res.render('new', { formData: {}, errors: {} });
    },


    async createUser(req, res) {
        try {
            const user = await User.create(req.body);
            res.json(user);
        } catch (err) {
            console.log(err);
            res.render('new', { formData: req.body, errors: err.errors });
        }
    },

    // Read all users
    async getUsers(req, res) {
        try {
            const users = await User.find();
            res.json(users);
        } catch (err) {
            res.status(500).json({ error: "Failed to fetch users" });
        }
    },


    // Render Registration Page
    renderRegister(req, res) {
        res.render('registration');
    },

    // Register User
    async registerUser(req, res) {
        try {
            const { username, password } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new UserAccount({ username, password: hashedPassword });
            await newUser.save();
            res.json({ message: "User registered successfully" });
        } catch (err) {
            console.log(err);
            res.status(500).json({ error: "Registration failed" });
        }
    },

    // Render Login Page
    renderLogin(req, res) {
        res.render('login');
    },

    // Login User
    async loginUser(req, res) {
    try {
        const { username, password } = req.body;
        const user = await UserAccount.findOne({ username });

        if (user && await bcrypt.compare(password, user.password)) {
            req.session.userId = user._id;
            req.session.username = user.username;
            return res.redirect('/users/home');  
        } else {
            return res.status(401).json({ message: "Invalid username or password" });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Login failed" });
    }
}
,

    // Logout User
logoutUser(req, res) {
    req.session.destroy(() => {
        res.redirect('/users/login');
    });
}

};
