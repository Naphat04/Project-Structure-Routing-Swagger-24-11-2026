const users = [{
    id: 10,
    name: 'Naphat',
    email: 'Naphat@gmail.com'
}];

exports.fetcUsers = () => {
    return users;
};

exports.addUser = (user) => {
    users.push(user);
    return user;
};