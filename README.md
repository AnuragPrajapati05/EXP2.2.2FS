# JWT Authentication for Banking API

Production-ready Node.js REST API for a banking system with JWT-based authentication, protected account access, and transaction handling.

## Tech Stack

- Node.js v18+
- Express.js
- MongoDB with Mongoose
- jsonwebtoken
- bcryptjs
- dotenv

## Project Structure

```text
.
├── config
│   └── db.js
├── middleware
│   └── authMiddleware.js
├── models
│   └── User.js
├── routes
│   ├── accountRoutes.js
│   └── authRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup

```bash
npm install
npm start
```

The API starts on `http://localhost:5000` by default.

## Environment Variables

Use `.env.example` as the sample file.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jwt_banking_api
JWT_SECRET=your_super_secure_jwt_secret
```

## API Endpoints

### 1. Register User

- Method: `POST`
- URL: `/api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "initialDeposit": 5000
}
```

### 2. Login User

- Method: `POST`
- URL: `/api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### 3. Get Account Details

- Method: `GET`
- URL: `/api/account`
- Header: `Authorization: Bearer <JWT_TOKEN>`

### 4. Create Transaction

- Method: `POST`
- URL: `/api/transaction`
- Header: `Authorization: Bearer <JWT_TOKEN>`

```json
{
  "type": "withdraw",
  "amount": 1000,
  "description": "ATM cash withdrawal"
}
```

## Postman Testing Examples

### Register

```bash
curl --location 'http://localhost:5000/api/auth/register' \
--header 'Content-Type: application/json' \
--data-raw '{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "initialDeposit": 5000
}'
```

### Login

```bash
curl --location 'http://localhost:5000/api/auth/login' \
--header 'Content-Type: application/json' \
--data-raw '{
  "email": "john@example.com",
  "password": "Password123"
}'
```

### Account Details

```bash
curl --location 'http://localhost:5000/api/account' \
--header 'Authorization: Bearer <JWT_TOKEN>'
```

### Transaction

```bash
curl --location 'http://localhost:5000/api/transaction' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <JWT_TOKEN>' \
--data-raw '{
  "type": "deposit",
  "amount": 2500,
  "description": "Cash deposit"
}'
```

## Git Commands

```bash
git init
git add .
git commit -m "Initial commit - JWT Banking API"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/jwt-banking-api.git
git push -u origin main
```
