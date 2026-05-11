const http = require('http');

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: body ? JSON.parse(body) : null
        });
      });
    });
    
    req.on('error', (err) => {
      reject(err);
    });
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Test function
async function testAPI() {
  console.log('🧪 Testing CRUD API Endpoints...\n');
  
  try {
    // Test 1: GET all items
    console.log('1️⃣ Testing GET /items');
    const getAllResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items',
      method: 'GET'
    });
    console.log(`   Status: ${getAllResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(getAllResponse.body, null, 2)}\n`);
    
    // Test 2: GET specific item (existing)
    console.log('2️⃣ Testing GET /items/1 (existing item)');
    const getExistingResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/1',
      method: 'GET'
    });
    console.log(`   Status: ${getExistingResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(getExistingResponse.body, null, 2)}\n`);
    
    // Test 3: GET specific item (non-existing)
    console.log('3️⃣ Testing GET /items/999 (non-existing item)');
    const getNonExistingResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/999',
      method: 'GET'
    });
    console.log(`   Status: ${getNonExistingResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(getNonExistingResponse.body, null, 2)}\n`);
    
    // Test 4: POST create new item
    console.log('4️⃣ Testing POST /items (create new item)');
    const newItem = {
      name: 'Test Smartphone',
      description: 'A high-end smartphone for testing',
      price: 699.99
    };
    const createResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, newItem);
    console.log(`   Status: ${createResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(createResponse.body, null, 2)}`);
    const createdItemId = createResponse.body.id;
    console.log(`   Created Item ID: ${createdItemId}\n`);
    
    // Test 5: POST with invalid data (missing fields)
    console.log('5️⃣ Testing POST /items (invalid data - missing fields)');
    const invalidItem = {
      name: 'Invalid Item'
    };
    const invalidCreateResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, invalidItem);
    console.log(`   Status: ${invalidCreateResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(invalidCreateResponse.body, null, 2)}\n`);
    
    // Test 6: PUT update existing item
    console.log('6️⃣ Testing PUT /items/1 (update existing item)');
    const updatedItem = {
      name: 'Updated Test Laptop',
      description: 'An updated high-performance laptop',
      price: 1099.99
    };
    const updateResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/1',
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      }
    }, updatedItem);
    console.log(`   Status: ${updateResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(updateResponse.body, null, 2)}\n`);
    
    // Test 7: PUT update non-existing item
    console.log('7️⃣ Testing PUT /items/999 (update non-existing item)');
    const updateNonExistingResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/999',
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      }
    }, updatedItem);
    console.log(`   Status: ${updateNonExistingResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(updateNonExistingResponse.body, null, 2)}\n`);
    
    // Test 8: DELETE existing item
    console.log('8️⃣ Testing DELETE /items/1 (delete existing item)');
    const deleteResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/1',
      method: 'DELETE'
    });
    console.log(`   Status: ${deleteResponse.statusCode}`);
    console.log(`   Response: ${deleteResponse.body}\n`);
    
    // Test 9: DELETE non-existing item
    console.log('9️⃣ Testing DELETE /items/999 (delete non-existing item)');
    const deleteNonExistingResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items/999',
      method: 'DELETE'
    });
    console.log(`   Status: ${deleteNonExistingResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(deleteNonExistingResponse.body, null, 2)}\n`);
    
    // Test 10: Final GET all items to see the state
    console.log('🔟 Testing GET /items (final state)');
    const finalGetResponse = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/items',
      method: 'GET'
    });
    console.log(`   Status: ${finalGetResponse.statusCode}`);
    console.log(`   Response: ${JSON.stringify(finalGetResponse.body, null, 2)}\n`);
    
    console.log('✅ All tests completed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the tests
testAPI();
