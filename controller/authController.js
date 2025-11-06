const express = require('express');
const router = express.Router();
const authModel = require('../model/authModel');
const { validateLogin } = require('../validation/authValidation');

router.post('/login', async (req, res) => {
    try {
        const valid = await validateLogin(req.body);
        if (!valid) return res.status(400).json({ message: "Username and password are required" });

        const { username, password } = req.body;
        const result = await authModel.login(username, password);

        res.json(result);

    } catch (err) {
        console.error('Login error:', err);
        res.status(401).json({ message: err.message });
    }
});


module.exports = router;