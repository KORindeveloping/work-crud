# CRUD API

A RESTful API built with Node.js, Express, and MongoDB to perform CRUD operations on items.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB (see [SETUP.md](./SETUP.md) for detailed instructions):
   - Install MongoDB locally
   - Use MongoDB Atlas (cloud)
   - Use Docker

3. Start the server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### GET /items
- Returns a list of all items in the database
- Response: 200 OK with array of item objects

### GET /items/:id
- Returns a specific item by ID
- Response: 200 OK with item object, or 404 Not Found

### POST /items
- Creates a new item in the database
- Request body: JSON object with name, description, and price
- Response: 201 Created with the new item object

Example request:
```json
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99
}
```

### PUT /items/:id
- Updates an existing item by ID
- Request body: JSON object with name, description, and price
- Response: 200 OK with updated item object, or 404 Not Found

### DELETE /items/:id
- Deletes an item by ID
- Response: 204 No Content, or 404 Not Found

## Item Object Structure

```json
{
  "id": "unique_identifier",
  "name": "Item name",
  "description": "Item description",
  "price": 99.99,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

## Error Handling

The API returns appropriate error responses:
- 400 Bad Request: Invalid input data or ID format
- 404 Not Found: Item not found
- 500 Internal Server Error: Server-side errors

## Testing

You can test the API using tools like Postman, curl, or any HTTP client.

Example curl commands:

```bash
# Get all items
curl http://localhost:3000/items

# Get specific item
curl http://localhost:3000/items/item_id

# Create new item
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"Test description","price":19.99}'

# Update item
curl -X PUT http://localhost:3000/items/item_id \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Item","description":"Updated description","price":29.99}'

# Delete item
curl -X DELETE http://localhost:3000/items/item_id
```
