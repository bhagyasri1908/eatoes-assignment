const express = require('express');
const router = express.Router();
const { getTopSellers } = require('../controllers/analyticsController');

// GET /api/analytics/top-sellers - Get top 5 selling items
router.get('/top-sellers', getTopSellers);

module.exports = router;