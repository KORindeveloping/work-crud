const Item = require('../models/Item');

// GET /items - Get all items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({});
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /items/:id - Get a specific item by ID
const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.status(200).json(item);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /items - Create a new item
const createItem = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    
    // Validation
    if (!name || !description || price === undefined) {
      return res.status(400).json({ 
        error: 'Name, description, and price are required' 
      });
    }
    
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ 
        error: 'Price must be a positive number' 
      });
    }
    
    const item = new Item({
      name,
      description,
      price
    });
    
    const savedItem = await item.save();
    res.status(201).json(savedItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

// PUT /items/:id - Update an existing item
const updateItem = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    
    // Validation
    if (!name || !description || price === undefined) {
      return res.status(400).json({ 
        error: 'Name, description, and price are required' 
      });
    }
    
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ 
        error: 'Price must be a positive number' 
      });
    }
    
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description, price },
      { new: true, runValidators: true }
    );
    
    if (!updatedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.status(200).json(updatedItem);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

// DELETE /items/:id - Delete an item
const deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    
    if (!deletedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};
