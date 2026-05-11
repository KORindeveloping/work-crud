# MongoDB Setup Guide

## Option 1: Install MongoDB Locally

### Windows
1. Download MongoDB Community Server from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu/Debian)
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package list and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: Use MongoDB Atlas (Cloud)

1. Sign up for a free account at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier is available)
3. Get your connection string
4. Update the `.env` file with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/crud-api?retryWrites=true&w=majority
   ```

## Option 3: Use Docker

```bash
# Pull and run MongoDB container
docker run --name mongodb -p 27017:27017 -d mongo:latest

# The connection string in .env should remain:
# MONGODB_URI=mongodb://localhost:27017/crud-api
```

## Verify Installation

Once MongoDB is running, you can verify the connection by:

1. Starting the server: `npm start`
2. You should see "MongoDB Connected: localhost" in the console
3. Visit `http://localhost:3000` to see the API is running

## Troubleshooting

- **Connection refused**: Make sure MongoDB is running and accessible
- **Authentication failed**: Check your MongoDB credentials in the connection string
- **Port already in use**: MongoDB might be running on a different port, update your connection string accordingly
