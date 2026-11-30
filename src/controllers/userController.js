const userService = require('../services/userService');
const AppError = require('../utils/AppError');

exports.getAllUsers = async (req, res) => {
    const users = await userService.fetcUsers();
    res.status(200).json(users);
};

exports.createUser = async (req, res) => {
    const newUser = await userService.addUser(req.body);
    res.status(201).json(newUser)
};

exports.updateUser = async (req, res) => {
    const id = Number(req.params.id);
    const user = await userService.updateUser(id, req.body);

    if(!user) {
        throw new AppError(404, 'ไม่พบ user');
    }
    res.status(200).json(user);
};

exports.deleteUser = async (req, res) => {
    const id = Number(req.params.id);
    const deleted = await userService.deleteUser(id);

    if (!deleted) {
        throw new AppError(404, 'ไม่พบ user');
    }
    res.status(204).send();
};
