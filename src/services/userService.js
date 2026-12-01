const AppError = require('../utils/AppError');
const userRepository = require('../repositories/userRepository');

exports.fetcUsers = async ({ page, limit }) => {
    const offset = (page - 1) * limit;
    const data = await userRepository.findAll(limit, offset);
    const total = await userRepository.count();

    return {
        data,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
};

exports.addUser = async (user) => {
    const existing = await userRepository.findByEmail(user.email);

    if (existing) {
        throw new AppError(409, 'ข้อมูลซ้ำ', ['email นี้มีอยู่แล้ว']);
    }
    return userRepository.create(user);
};

exports.updateUser = async (id, user) => {
    const existing = await userRepository.findByEmail(user.email);

    if (existing && existing.id !== id) {
        throw new AppError(409, 'ข้อมูลซ้ำ', ['email นี้มีอยู่แล้ว']);
    }
    return userRepository.update(id, user);
};

exports.deleteUser = (id) => {
    return userRepository.remove(id);
};