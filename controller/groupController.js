const express = require('express');
const router = express.Router();

const groupModel = require('../model/groupModel');
const { validateGroupCRUD, validateGroupMapping } = require('../validation/groupValidation');

router.post('/create-group', async (req, res) => {
    const valid = await validateGroupCRUD(req.body, 'create');
    if (!valid) return res.status(400).json({ message: 'Invalid input' });

    try {
        const groupId = await groupModel.createGroup(req.body);
        res.json({ message: 'Group created successfully', group_id: groupId });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/get-groups', async (req, res) => {
    try {
        const groups = await groupModel.getAllGroups();
        res.json(groups);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/get-group-by-id', async (req, res) => {
    const valid = await validateGroupCRUD(req.body, 'getOne');
    if (!valid) return res.status(400).json({ message: 'Group ID is required' });

    try {
        const group = await groupModel.getGroupById(req.body.group_id);
        res.json(group);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/update-group', async (req, res) => {
    const valid = await validateGroupCRUD(req.body, 'update');
    if (!valid) return res.status(400).json({ message: 'Invalid input' });

    try {
        await groupModel.updateGroup(req.body);
        res.json({ message: 'Group updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/delete-group', async (req, res) => {
    const valid = await validateGroupCRUD(req.body, 'delete');
    if (!valid) return res.status(400).json({ message: 'Group ID is required' });

    try {
        await groupModel.deleteGroup(req.body.group_id);
        res.json({ message: 'Group deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/map-modules-to-group', async (req, res) => {
    const { group_id, module_ids } = req.body;
    const valid = await validateGroupMapping(req.body);

    if (!valid) return res.status(400).json({ message: 'Invalid input' });

    try {
        await groupModel.mapModulesToGroup(group_id, module_ids);
        res.json({ message: 'Modules mapped successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/map-groups-to-user', async (req, res) => {
    const { user_id, group_ids } = req.body;
    const valid = await validateGroupMapping(req.body);

    if (!valid) return res.status(400).json({ message: 'Invalid input' });

    try {
        await groupModel.mapGroupsToUser(user_id, group_ids);
        res.json({ message: 'Groups mapped successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
