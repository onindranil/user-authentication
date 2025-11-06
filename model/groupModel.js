const groupDao = require('../dao/groupDao');

exports.createGroup = async (data) => {
    return await groupDao.createGroup(data);
};

exports.getAllGroups = async () => {
    return await groupDao.getAllGroups();
};

exports.getGroupById = async (group_id) => {
    return await groupDao.getGroupById(group_id);
};

exports.updateGroup = async (data) => {
    return await groupDao.updateGroup(data);
};

exports.deleteGroup = async (group_id) => {
    return await groupDao.deleteGroup(group_id);
};

exports.mapModulesToGroup = async (group_id, module_ids) => {
    return await groupDao.mapModulesToGroup(group_id, module_ids);
};

exports.mapGroupsToUser = async (user_id, group_ids) => {
    return await groupDao.mapGroupsToUser(user_id, group_ids);
};
