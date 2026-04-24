# Simple Bookstore Backend

A minimal backend API to manage books using Node.js, Express.js, and MongoDB.

## Ubuntu + mongosh Setup

1. Install MongoDB server and mongosh:

```bash
sudo apt-get update
sudo apt-get install -y mongodb-mongosh
```

2. Install MongoDB Community server (if not already installed):

```bash
sudo apt-get install -y gnupg curl
curl -fsSL https://pgp.mongodb.com/server-8.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/8.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

3. Start MongoDB service:

```bash
sudo systemctl enable mongod
sudo systemctl start mongod
sudo systemctl status mongod
```

4. Verify with mongosh:

```bash
mongosh
use bookstore
db.books.find()
```

5. Run this API:

```bash
npm install
npm start
```

## Features

- Add a new book
- Get all books
- Update a book
- Delete a book

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example` and set your MongoDB connection:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/bookstore
```

3. Start the server:

```bash
npm start
```

## API Endpoints

- `POST /books`
- `GET /books`
- `PUT /books/:id`
- `DELETE /books/:id`

### Example request body for `POST /books`

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 499,
  "genre": "Self-help"
}
```
