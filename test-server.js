const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;

// In-memory storage for testing
let items = [
  {
    id: '1',
    name: 'Test Laptop',
    description: 'A high-performance laptop for testing',
    price: 999.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Middleware
app.use(cors());
app.use(express.json());

// GET /items - Get all items
app.get('/items', (req, res) => {
  res.status(200).json(items);
});

// GET /items/:id - Get a specific item by ID
app.get('/items/:id', (req, res) => {
  const item = items.find(item => item.id === req.params.id);
  
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  res.status(200).json(item);
});

// POST /items - Create a new item
app.post('/items', (req, res) => {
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
  
  const newItem = {
    id: uuidv4(),
    name,
    description,
    price,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT /items/:id - Update an existing item
app.put('/items/:id', (req, res) => {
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
  
  const itemIndex = items.findIndex(item => item.id === req.params.id);
  
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  const updatedItem = {
    ...items[itemIndex],
    name,
    description,
    price,
    updatedAt: new Date().toISOString()
  };
  
  items[itemIndex] = updatedItem;
  res.status(200).json(updatedItem);
});

// DELETE /items/:id - Delete an item
app.delete('/items/:id', (req, res) => {
  const itemIndex = items.findIndex(item => item.id === req.params.id);
  
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  items.splice(itemIndex, 1);
  res.status(204).send();
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Test CRUD API is running',
    endpoints: {
      'GET /items': 'Get all items',
      'GET /items/:id': 'Get item by ID',
      'POST /items': 'Create new item',
      'PUT /items/:id': 'Update item by ID',
      'DELETE /items/:id': 'Delete item by ID'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Test server is running on port ${PORT}`);
});

module.exports = app;
