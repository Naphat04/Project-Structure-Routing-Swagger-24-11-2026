const userRepository = require('../repositories/userRepository');

exports.fetcUsers = () => {
    return userRepository.findAll();
};

exports.addUser = (user) => {
    return userRepository.create(user);
};

exports.updateUser = (id, user) => {
    return userRepository.update(id, user);
};

exports.deleteUser = (id) => {
    return userRepository.remove(id);
};