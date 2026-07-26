const express = require('express');
const { listBusinesses, getBusiness, createBusiness, myBusinesses } = require('../controllers/businessController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

const router = express.Router();

// Public: browse approved listings
router.get('/', listBusinesses);

// Authenticated: owner's own listings (must come before /:id)
router.get('/mine', authenticate, requireRole('business_owner', 'admin'), myBusinesses);

// Public: view one business
router.get('/:id', getBusiness);

// Authenticated: submit a new business
router.post('/', authenticate, requireRole('business_owner', 'admin'), createBusiness);

module.exports = router;