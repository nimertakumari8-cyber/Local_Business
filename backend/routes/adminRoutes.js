const express = require('express');
const { listPending, approveBusiness, rejectBusiness } = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

const router = express.Router();

// Every route below requires being logged in AND having the admin role
router.use(authenticate, requireRole('admin'));

router.get('/businesses', listPending);
router.patch('/businesses/:id/approve', approveBusiness);
router.patch('/businesses/:id/reject', rejectBusiness);

module.exports = router;