const userDao = require('../dao/userDao');
const bcrypt = require('bcrypt');

exports.registerUser = async (userData) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const userId = await userDao.createUser({
        full_name: userData.full_name,
        email: userData.email,
        username: userData.username,
        password_hash: hashedPassword,
        phone: userData.phone
    });

    if (userData.roles?.length > 0) {
        await userDao.assignRolesToUser(userId, userData.roles);
    }

    if (userData.modules?.length > 0) {
        await userDao.assignModulesToUser(userId, userData.modules);
    }

    return { insertId: userId };
};

exports.getAllUsersWithDetails = async () => {
    const users = await userDao.getAllUsersWithDetails();

    return users.map(u => ({
        user_id: u.user_id,
        full_name: u.full_name,
        email: u.email,
        username: u.username,
        phone: u.phone,
        status: u.status,
        roles: u.role_ids
            ? u.role_ids.split(',').map((id, i) => ({
                role_id: parseInt(id),
                role_name: u.role_names.split(',')[i]
            }))
            : [],
        modules: u.module_ids
            ? u.module_ids.split(',').map((id, i) => ({
                module_id: parseInt(id),
                module_name: u.module_names.split(',')[i]
            }))
            : []
    }));
};

exports.getAllRoles = async () => {
    return await userDao.getAllRoles();
};

exports.getAllModules = async () => {
    return await userDao.getAllModules();
};


exports.mapRolesToUser = async (userId, roleIds) => {
    await userDao.removeRolesFromUser(userId);
    if (roleIds?.length > 0) await userDao.assignRolesToUser(userId, roleIds);
};

exports.mapModulesToUser = async (userId, moduleIds) => {
    await userDao.removeModulesFromUser(userId);
    if (moduleIds?.length > 0) await userDao.assignModulesToUser(userId, moduleIds);
};
