

const User = require("../models/student")

// Get All Users
exports.getAllUsers = (req, res) => {

    User.find()

    .then((users) => {
        res.json({ users: users });
    })

    .catch((error) => {
        res.status(500).json({ message: error.message });
    });

};


// Signup User
exports.signupUser = (req, res) => {

    const { username, email, password } = req.body;

    User.findOne({ username: username })

    .then((user) => {

        if (user) {
            return res.json({
                success: false,
                message: "Username already exists"
            });
        }

        const newUser = new User({
            username: username,
            email: email,
            password: password
        });

        newUser.save()

        .then(() => {
            res.json({
                success: true,
                message: "Registered successfully"
            });
        })

        .catch((error) => {
            res.status(500).json({
                success: false,
                message: error.message
            });
        });

    })

    .catch((error) => {
        res.status(500).json({
            success: false,
            message: error.message
        });
    });

};


// Login User
exports.loginUser = (req, res) => {

    const { username,email, password } = req.body;

    User.findOne({ username: username })

    .then((user) => {

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        if (user.password === password) {
            return res.json({
                success: true,
                message: "Logged in successfully"
            });
        }

        res.json({
            success: false,
            message: "Invalid password"
        });

    })

    .catch((error) => {
        res.status(500).json({
            success: false,
            message: error.message
        });
    });

};
