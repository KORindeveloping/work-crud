const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
} = require('../controllers/itemController');

// GET /items - Get all items
router.get('/', getAllItems);

// GET /items/:id - Get a specific item by ID
router.get('/:id', getItemById);

// POST /items - Create a new item
router.post('/', createItem);

// PUT /items/:id - Update an existing item
router.put('/:id', updateItem);

// DELETE /items/:id - Delete an item
router.delete('/:id', deleteItem);

module.exports = router;
