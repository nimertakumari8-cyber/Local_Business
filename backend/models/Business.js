const pool = require('../config/db');

const Business = {
  async findAllApproved({ category, city, q } = {}) {
    const conditions = [`b.status = 'approved'`];
    const values = [];
    let idx = 1;

    if (category) {
      conditions.push(`c.slug = $${idx++}`);
      values.push(category);
    }
    if (city) {
      conditions.push(`b.city ILIKE $${idx++}`);
      values.push(`%${city}%`);
    }
    if (q) {
      conditions.push(`(b.name ILIKE $${idx} OR b.description ILIKE $${idx})`);
      values.push(`%${q}%`);
      idx++;
    }

    const { rows } = await pool.query(
      `SELECT b.*, c.name AS category_name, c.slug AS category_slug
       FROM businesses b
       LEFT JOIN categories c ON b.category_id = c.id
       WHERE ${conditions.join(' AND ')}
       ORDER BY b.created_at DESC`,
      values
    );
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query(
      `SELECT b.*, c.name AS category_name, c.slug AS category_slug
       FROM businesses b LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.id = $1`,
      [id]
    );
    return rows[0] || null;
  },

  async findByOwner(ownerId) {
    const { rows } = await pool.query(
      `SELECT b.*, c.name AS category_name
       FROM businesses b LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.owner_id = $1 ORDER BY b.created_at DESC`,
      [ownerId]
    );
    return rows;
  },

  async create({ ownerId, categoryId, name, description, services, email, phone, website, addressLine, city, state, postalCode }) {
    const { rows } = await pool.query(
      `INSERT INTO businesses
        (owner_id, category_id, name, description, services, email, phone, website, address_line, city, state, postal_code, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,'pending')
       RETURNING *`,
      [ownerId, categoryId || null, name, description, services || [], email, phone, website, addressLine, city, state, postalCode]
    );
    return rows[0];
  },

  async setStatus(id, status) {
    const { rows } = await pool.query(
      `UPDATE businesses SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    return rows[0];
  },

  async findAllForAdmin(status) {
    const { rows } = await pool.query(
      `SELECT b.*, c.name AS category_name
       FROM businesses b LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.status = $1 ORDER BY b.created_at ASC`,
      [status]
    );
    return rows;
  },
};

module.exports = Business;