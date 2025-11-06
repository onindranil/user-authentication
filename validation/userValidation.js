module.exports.validateRegister = async (data) => {
    if (!data.full_name || !data.email || !data.username || !data.password) {
        console.log('Required fields are missing');
        return false;
    }

    if (!Array.isArray(data.roles) || data.roles.length === 0) {
        console.log('At least one role is required');
        return false;
    }

    if (!Array.isArray(data.modules) || data.modules.length === 0) {
        console.log('At least one module is required');
        return false;
    }

    return true;
};

exports.validateRoleMapping = async (data) => {
    if (!data.user_id) {
        console.log("user_id is required");
        return false;
    }

    if (!Array.isArray(data.roles) || data.roles.length === 0) {
        console.log("roles array is required and cannot be empty");
        return false;
    }

    return true;
};

exports.validateModuleMapping = async (data) => {
    if (!data.user_id) {
        console.log("user_id is required");
        return false;
    }

    if (!Array.isArray(data.modules) || data.modules.length === 0) {
        console.log("modules array is required and cannot be empty");
        return false;
    }

    return true;
};

