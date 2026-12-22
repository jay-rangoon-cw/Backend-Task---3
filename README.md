# Demo-Task-3-test - 1

A Node.js + Express API project with **JWT auth**, **refresh token in cookie**, **role-based authorization**, and **hybrid database usage**:

- **MySQL (Sequelize):** users and activity logs
- **MongoDB (Mongoose):** products and cart

This README explains exactly what is implemented so anyone can recreate the same project.

---

## 1) Tech Stack

- Node.js (ES Modules)
- Express
- JWT (`jsonwebtoken`)
- Cookie parser (`cookie-parser`)
- Validation (`express-validator`)
- MySQL + Sequelize
- MongoDB + Mongoose
- Swagger (`swagger-jsdoc`, `swagger-ui-express`)
- `nodemon` for development

---

## 2) Project Purpose

This project demonstrates:

1. User signup/login with hashed password
2. Access token + refresh token flow
3. Protected routes with middleware
4. Role-based access (`user`, `admin`)
5. Product and cart management
6. User activity logging
7. API docs through Swagger

---

## 3) Database Design (Important)

### MySQL (via Sequelize)

Used for:

- `user` table
- `log` table

Relations:

- One user has many logs
- One log belongs to one user

### MongoDB (via Mongoose)

Used for:

- `Product` collection
- `Cart` collection

Cart stores:

- `userId` (as string, mapped to SQL user id)
- Array of products with `productId` and `quantity`

---

## 4) Environment Variables

Create `.env` in project root with values like:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
DATABASE_NAME=demo
DATABASE_USER=root
DATABASE_PASSWORD=your_mysql_password
REFRESH_TOKEN_SECRET=some_secret_key_for_refresh_token
ACCESS_TOKEN_SECRET=some_secret_key_for_access_token
```

Notes:

- MySQL host is currently hardcoded as `localhost` in Sequelize config.
- Ensure both MySQL and MongoDB are running/reachable.

---

## 5) Setup Instructions

1. Install dependencies

   ```bash
   npm install
   ```

2. Ensure MySQL database exists
   - Create DB matching `DATABASE_NAME`
   - Keep credentials same as `.env`

3. Run project

   ```bash
   npm start
   ```

4. Open API docs
   - `http://localhost:3000/api-docs`

---

## 6) Auth & Security Flow

### On signup/login

- Server generates:
  - **Access token** (15 min)
  - **Refresh token** (7 days)
- Refresh token is stored in **httpOnly cookie** (`refreshToken`)

### For protected routes

- Send header:
  - `Authorization: Bearer <accessToken>`

### Refresh access token

- Call refresh endpoint with cookie present
- New access token is returned

### Role checks

- `adminProtected` middleware: only admin can access
- `userProtected` middleware: own records or admin

---

## 7) API Endpoints (Actual mounted routes)

Base URL: `http://localhost:3000`

## Public Endpoints

### 1) Signup

- **POST** `/api/signup`
- Body:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "user"
}
```

- Response: access token + refresh cookie + user created + signup log + empty cart

### 2) Login

- **POST** `/api/login`
- Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

- Response: access token + refresh cookie + login log

### 3) Refresh Access Token

- **GET** `/api/refresh`
- Requires `refreshToken` cookie
- Response: new access token

### 4) Swagger Docs

- **GET** `/api-docs`

---

## Protected Endpoints (require Bearer token)

### Product APIs

1. **GET** `/api/products`
   - Fetch all products

2. **POST** `/api/add-product`
   - Body:
   ```json
   {
     "name": "iPhone 15",
     "price": 999,
     "description": "Latest model"
   }
   ```

### Cart APIs

1. **GET** `/api/cart/`
   - Get current user cart

2. **POST** `/api/cart/add-to-cart`
   - Body:

   ```json
   {
     "productId": "<mongo_product_id>",
     "quantity": 2
   }
   ```

3. **POST** `/api/cart/remove-from-cart`
   - Body:
   ```json
   {
     "productId": "<mongo_product_id>",
     "quantity": 1
   }
   ```

### Log APIs

1. **GET** `/api/user-activity`
   - Admin only
   - Returns all users with logs

2. **GET** `/api/user-activity/:userId`
   - User can access own logs
   - Admin can access any user logs

---

## 8) Request Validation Rules

### Signup

- `name` required
- `email` valid and unique
- `password` min 6 chars
- `confirmPassword` must match password
- `role` optional, must be `user` or `admin`

### Login

- `email` required + valid + must exist
- `password` required + must match hashed password

### Add Product

- `name` required
- `price` numeric
- `description` string

### Cart

- `productId` required
- `quantity` optional, integer >= 1

---

## 9) Folder Guide

- `app.js` → app bootstrap, DB connect, middleware, route mounting
- `config/` → env, DB clients, sequelize init, swagger config
- `controllers/` → route handler logic
- `routes/` → API routes + swagger annotations
- `models/` → Sequelize and Mongoose models
- `middlewares/` → auth/authorization/validation middleware
- `validators/` → request validators
- `jwt/` → token generate/verify logic

---

## 10) Recreate Same Project (Checklist)

If someone wants to build this exact project from scratch, follow this order:

1. Initialize Node project with ES modules
2. Install all dependencies from `package.json`
3. Configure `.env`
4. Setup Sequelize MySQL connection
5. Setup Mongoose Mongo connection
6. Create `User` + `Log` Sequelize models and relation
7. Create `Product` + `Cart` Mongoose models
8. Implement JWT helpers (access/refresh)
9. Implement auth + protected middlewares
10. Build signup/login/refresh routes
11. Build products/cart routes
12. Build logs routes with role checks
13. Integrate Swagger docs at `/api-docs`
14. Run and test using Postman/Swagger

---

## 11) Important Implementation Notes

- This project intentionally mixes SQL + NoSQL.
- Access token payload currently has `_id` and `name`.
- Refresh token is read from cookies (not auth header).
- Protected middleware is applied globally after public routes.

---

If needed, I can also add a **Postman collection JSON** and a **step-by-step test sequence** (signup → login → add product → add to cart → fetch logs) for faster onboarding.
