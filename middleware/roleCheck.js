const jwt = require('jsonwebtoken');

const roleCheck = (allowedRoles) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.sendStatus(401);

        const token = authHeader.split(' ')[1];

        try {
            const user = jwt.verify(token, 'your_jwt_secret');
            if (!allowedRoles.includes(user.role)) {
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }
    };
};

module.exports = roleCheck;
