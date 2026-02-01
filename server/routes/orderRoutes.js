const express = require('express');
const router = express.Router();
const {
  getOrders,
  getOrder,
  updateOrderStatus
} = require('../controllers/orderController');

// GET /api/orders - Get all orders with pagination
router.get('/', getOrders);

// GET /api/orders/:id - Get single order
router.get('/:id', getOrder);

// PATCH /api/orders/:id/status - Update order status
router.patch('/:id/status', updateOrderStatus);

module.exports = router;