const db = require('../config/db');

exports.createGroup = (data) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO module_groups (group_name, description)
            VALUES (?, ?)
        `;
        db.query(sql, [data.group_name, data.description || null], (err, result) => {
            if (err) return reject(err);
            resolve(result.insertId);
        });
    });
};

exports.getAllGroups = () => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM module_groups ORDER BY group_id DESC';
        db.query(sql, (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

exports.getGroupById = (group_id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM module_groups WHERE group_id = ?';
        db.query(sql, [group_id], (err, rows) => {
            if (err) return reject(err);
            resolve(rows[0]);
        });
    });
};

exports.updateGroup = (data) => {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE module_groups
            SET group_name = ?, description = ?
            WHERE group_id = ?
        `;
        db.query(sql, [data.group_name, data.description || null, data.group_id], (err) => {
            if (err) return reject(err);
            resolve(true);
        });
    });
};

exports.deleteGroup = (group_id) => {
    return new Promise((resolve, reject) => {
        const sql = 'DELETE FROM module_groups WHERE group_id = ?';
        db.query(sql, [group_id], (err) => {
            if (err) return reject(err);
            resolve(true);
        });
    });
};


exports.mapModulesToGroup = (group_id, module_ids) => {
    return new Promise((resolve, reject) => {
        const deleteSql = 'DELETE FROM group_modules WHERE group_id = ?';
        db.query(deleteSql, [group_id], (err) => {
            if (err) return reject(err);

            if (!module_ids || module_ids.length === 0) {
                return resolve(true); // no modules to insert
            }

            const insertSql = 'INSERT INTO group_modules (group_id, module_id) VALUES ?';
            const values = module_ids.map(id => [group_id, id]);

            db.query(insertSql, [values], (err2) => {
                if (err2) return reject(err2);
                resolve(true);
            });
        });
    });
};

exports.mapGroupsToUser = (user_id, group_ids) => {
    return new Promise((resolve, reject) => {
        const deleteSql = 'DELETE FROM user_groups WHERE user_id = ?';
        db.query(deleteSql, [user_id], (err) => {
            if (err) return reject(err);

            if (!group_ids || group_ids.length === 0) {
                return resolve(true); // no groups to insert
            }

            const insertSql = 'INSERT INTO user_groups (user_id, group_id) VALUES ?';
            const values = group_ids.map(id => [user_id, id]);

            db.query(insertSql, [values], (err2) => {
                if (err2) return reject(err2);
                resolve(true);
            });
        });
    });
};

