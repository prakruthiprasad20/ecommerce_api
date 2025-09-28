# 🛒 Ecommerce API

A simple **E-commerce API** built with **Node.js, Express, MongoDB, JWT Authentication, and Mongoose**.  
Users can register, log in, manage products and handle carts.



## 🚀 Features
- User Registration & Login with JWT Authentication
- Create, Read, Update, Delete (CRUD) Products
- Add/Remove Items in Cart
- Fetch User-Specific Carts
- Secure routes with Middleware
- Password hashing with Bcrypt


## ⚡ Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Bcrypt](https://img.shields.io/badge/Bcrypt-003B57?style=for-the-badge&logo=key&logoColor=white)



## 📌 API Routes

### 🔑 User Routes
- `POST /api/user/register` → Register new user  
- `POST /api/user/login` → User login  

### 🛍️ Product Routes
- `POST /api/product/new` → Create new product **(Auth required)**  
- `GET /api/product/` → Get all products  
- `GET /api/product/:id` → Get product by ID  
- `PUT /api/product/:id` → Update product **(Auth required)**  
- `DELETE /api/product/:id` → Delete product **(Auth required)**  

### 🛒 Cart Routes
- `POST /api/cart/new` → Add item to cart **(Auth required)**  
- `GET /api/cart/` → Get all cart items  
- `PUT /api/cart/:id` → Update item quantity in cart  
- `DELETE /api/cart/:id` → Remove item from cart  



## 🧪 Postman Examples

### Register User
```json
POST /api/user/register
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "mypassword"
}
```

### Login User
```json
POST /api/user/login
{
  "email": "alice@example.com",
  "password": "mypassword"
}
```
### Create Product (Auth required)

```json
POST /api/product/new
Headers: { "Auth": "your_jwt_token" }
{
  "name": "Smartphone",
  "description": "Latest model",
  "price": 29999,
  "stock": 50
}
```
### Add Item to Cart (Auth required)
```json
POST /api/cart/new
Headers: { "Auth": "your_jwt_token" }
{
  "productId": "64f123abc456def7890",
  "qty": 2
}

```
## ⚙️ Setup Instructions

1. **Clone the repo**
```bash
git clone https://github.com/prakruthiprasad20/ecommerce_api.git
cd ecommerce_api
```
2. **Install dependencies**
```bash
npm install
```
3. Create a .env file in the root
```bash
PORT=your_port_number
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
````

4. Start the server
 ```bash

npm run dev
```
