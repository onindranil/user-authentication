const authDao = require('../dao/authDao');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { JWT_SECRET } = require('../config/config')

exports.login = async (username, password) => {
    const user = await authDao.getUserByUsername(username);

    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) throw new Error('Invalid credentials');

    const roles = await authDao.getUserRoles(user.user_id);
    const modules = await authDao.getUserModules(user.user_id);

    const token = jwt.sign(
        { user_id: user.user_id, username: user.username, roles },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    return {
        message: "Login successful",
        token,
        user: {
            id: user.user_id,
            username: user.username,
            roles,
            modules
        }
    };
};
