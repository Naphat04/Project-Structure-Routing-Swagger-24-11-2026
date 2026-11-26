const userService = require('../services/userService');

exports.getAllUsers = (req, res) => {
    const users = userService.fetcUsers();
    res.status(200).json(users);
};

exports.createUser =(req, res) => {
    const newUser = userService.addUser(req.body);
    res.status(201).json(newUser)
};

