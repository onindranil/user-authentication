const db = require('../config/db');

exports.getUserByUsername = async (username) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM users WHERE username = ?';
        db.query(sql, [username], (err, results) => {
            if (err) return reject(err);
            resolve(results.length ? results[0] : null);
        });
    });
};

exports.getUserRoles = async (userId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT r.role_id, r.role_name
            FROM user_roles ur
            JOIN roles r ON ur.role_id = r.role_id
            WHERE ur.user_id = ?;
        `;
        db.query(sql, [userId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

exports.getUserModules = async (userId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT m.module_id, m.module_name
            FROM user_modules um
            JOIN modules m ON um.module_id = m.module_id
            WHERE um.user_id = ?;
        `;
        db.query(sql, [userId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};
