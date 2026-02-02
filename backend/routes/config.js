const express = require('express');
const { getFlags } = require('../config/featureFlags');

const router = express.Router();

/**
 * GET /api/config/features
 * Mengembalikan semua feature flags untuk frontend (public, tidak rahasia).
 */
router.get('/features', (req, res) => {
  res.json(getFlags());
});

module.exports = router;
