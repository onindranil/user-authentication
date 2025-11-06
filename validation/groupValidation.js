exports.validateGroupCRUD = async (data, action) => {
    if (!data) return false;

    switch (action) {
        case 'create':
            return !!(data.group_name);
        case 'update':
            return !!(data.group_id && data.group_name);
        case 'delete':
        case 'getOne':
            return !!(data.group_id);
        default:
            return false;
    }
};


exports.validateGroupMapping = async (data) => {
    if (!data) return false;

    if (data.group_id && (!data.module_ids || !Array.isArray(data.module_ids) || data.module_ids.length === 0))
        return false;

    if (data.user_id && (!data.group_ids || !Array.isArray(data.group_ids) || data.group_ids.length === 0))
        return false;

    return true;
};
