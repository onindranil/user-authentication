const express = require('express');
const router = express.Router();
const userModel = require('../model/userModel');
const validation = require('../validation/userValidation');

router.post('/register', async (req, res) => {
    const isValid = await validation.validateRegister(req.body);
    if (!isValid) {
        return res.status(400).json({ message: 'Invalid input parameters' });
    }

    const { full_name, email, username, password, phone, roles, modules } = req.body;

    try {
        const result = await userModel.registerUser({
            full_name,
            email,
            username,
            password,
            phone,
            roles,
            modules
        });

        res.status(201).json({
            message: 'User registered successfully',
            user_id: result.insertId
        });
    } catch (err) {
        console.error('Registration Error:', err);
        res.status(500).json({ message: 'Failed to register user', error: err.message });
    }
});

router.get('/users', async (req, res) => {
    try {
        const users = await userModel.getAllUsersWithDetails();
        res.status(200).json(users);
    } catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ message: 'Failed to fetch users', error: err.message });
    }
});

router.get('/roles', async (req, res) => {
    try {
        const roles = await userModel.getAllRoles();
        res.json(roles);
    } catch (err) {
        console.error('Error fetching roles:', err);
        res.status(500).json({ message: 'Error fetching roles' });
    }
});

router.get('/modules', async (req, res) => {
    try {
        const modules = await userModel.getAllModules();
        res.json(modules);
    } catch (err) {
        console.error('Error fetching modules:', err);
        res.status(500).json({ message: 'Error fetching modules' });
    }
});

router.post('/map-roles', async (req, res) => {
    const valid = await validation.validateRoleMapping(req.body);
    if (!valid) return res.status(400).json({ message: "Invalid or missing parameters" });

    try {
        const { user_id, roles } = req.body;
        await userModel.mapRolesToUser(user_id, roles);
        res.json({ message: 'Roles mapped successfully' });
    } catch (err) {
        console.error('Error mapping roles:', err);
        res.status(500).json({ message: 'Error mapping roles', error: err.message });
    }
});

router.post('/map-modules', async (req, res) => {
    const valid = await validation.validateModuleMapping(req.body);
    if (!valid) return res.status(400).json({ message: "Invalid or missing parameters" });

    try {
        const { user_id, modules } = req.body;
        await userModel.mapModulesToUser(user_id, modules);
        res.json({ message: 'Modules mapped successfully' });
    } catch (err) {
        console.error('Error mapping modules:', err);
        res.status(500).json({ message: 'Error mapping modules', error: err.message });
    }
});

module.exports = router;
