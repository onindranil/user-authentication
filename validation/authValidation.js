exports.validateLogin = async (data) => {
    if (!data.username || data.username.trim() === "") {
        console.log("username is required");
        return false;
    }

    if (!data.password || data.password.trim() === "") {
        console.log("password is required");
        return false;
    }

    return true;
};
