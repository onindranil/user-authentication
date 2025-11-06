const db = require('../config/db');

exports.createUser = async (user) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO users (full_name, email, username, password_hash, phone)
            VALUES (?, ?, ?, ?, ?)
        `;
        db.query(sql, [user.full_name, user.email, user.username, user.password_hash, user.phone], (err, result) => {
            if (err) return reject(err);
            resolve(result.insertId);
        });
    });
};

exports.assignRolesToUser = async (userId, roleIds) => {
    return new Promise((resolve, reject) => {
        if (!roleIds || roleIds.length === 0) return resolve();

        const values = roleIds.map(roleId => [userId, roleId]);
        const sql = `INSERT INTO user_roles (user_id, role_id) VALUES ?`;

        db.query(sql, [values], (err) => {
            if (err) return reject(err);
            resolve();
        });
    });
};

exports.assignModulesToUser = async (userId, moduleIds) => {
    return new Promise((resolve, reject) => {
        if (!moduleIds || moduleIds.length === 0) return resolve();

        const values = moduleIds.map(moduleId => [userId, moduleId]);
        const sql = `INSERT INTO user_modules (user_id, module_id) VALUES ?`;

        db.query(sql, [values], (err) => {
            if (err) return reject(err);
            resolve();
        });
    });
};

exports.getAllUsersWithDetails = async () => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT 
                u.user_id,
                u.full_name,
                u.email,
                u.username,
                u.phone,
                u.status,

                GROUP_CONCAT(DISTINCT r.role_id ORDER BY r.role_id SEPARATOR ',') AS role_ids,
                GROUP_CONCAT(DISTINCT r.role_name ORDER BY r.role_id SEPARATOR ',') AS role_names,

                GROUP_CONCAT(DISTINCT m.module_id ORDER BY m.module_id SEPARATOR ',') AS module_ids,
                GROUP_CONCAT(DISTINCT m.module_name ORDER BY m.module_id SEPARATOR ',') AS module_names

            FROM users u
            LEFT JOIN user_roles ur ON u.user_id = ur.user_id
            LEFT JOIN roles r ON ur.role_id = r.role_id
            LEFT JOIN user_modules um ON u.user_id = um.user_id
            LEFT JOIN modules m ON um.module_id = m.module_id
            GROUP BY u.user_id
            ORDER BY u.user_id ASC
        `;

        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};


exports.getAllRoles = async () => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT role_id, role_name, description
            FROM roles
            ORDER BY role_id ASC
        `;
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

exports.getAllModules = async () => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT module_id, module_name, description, is_active
            FROM modules
            ORDER BY module_id ASC
        `;
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

exports.removeRolesFromUser = async (userId) => {
    return new Promise((resolve, reject) => {
        const sql = 'DELETE FROM user_roles WHERE user_id = ?';
        db.query(sql, [userId], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

exports.removeModulesFromUser = async (userId) => {
    return new Promise((resolve, reject) => {
        const sql = 'DELETE FROM user_modules WHERE user_id = ?';
        db.query(sql, [userId], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};
