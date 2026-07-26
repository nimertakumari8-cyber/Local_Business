const Business = require('../models/Business');

async function listBusinesses(req, res) {
  try {
    const { category, city, q } = req.query;
    const businesses = await Business.findAllApproved({ category, city, q });
    res.json({ businesses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load businesses.' });
  }
}

async function getBusiness(req, res) {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) return res.status(404).json({ error: 'Business not found.' });
    res.json({ business });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load this business.' });
  }
}

async function createBusiness(req, res) {
  try {
    const { name, description, categoryId, services, email, phone, website, addressLine, city, state, postalCode } = req.body;

    if (!name || !description) {
      return res.status(400).json({ error: 'Business name and description are required.' });
    }

    const business = await Business.create({
      ownerId: req.user.id,
      categoryId, name, description,
      services: Array.isArray(services) ? services : [],
      email, phone, website, addressLine, city, state, postalCode,
    });

    res.status(201).json({ business, message: 'Business submitted and pending admin approval.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not submit your business.' });
  }
}

async function myBusinesses(req, res) {
  try {
    const businesses = await Business.findByOwner(req.user.id);
    res.json({ businesses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load your listings.' });
  }
}

module.exports = { listBusinesses, getBusiness, createBusiness, myBusinesses };