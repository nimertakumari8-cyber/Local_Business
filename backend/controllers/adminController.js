const Business = require('../models/Business');

async function listPending(req, res) {
  try {
    const status = req.query.status || 'pending';
    const businesses = await Business.findAllForAdmin(status);
    res.json({ businesses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load businesses for moderation.' });
  }
}

async function approveBusiness(req, res) {
  try {
    const business = await Business.setStatus(req.params.id, 'approved');
    if (!business) return res.status(404).json({ error: 'Business not found.' });
    res.json({ business, message: 'Business approved.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not approve this business.' });
  }
}

async function rejectBusiness(req, res) {
  try {
    const business = await Business.setStatus(req.params.id, 'rejected');
    if (!business) return res.status(404).json({ error: 'Business not found.' });
    res.json({ business, message: 'Business rejected.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not reject this business.' });
  }
}

module.exports = { listPending, approveBusiness, rejectBusiness };