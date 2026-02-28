# 🌿 GreenLeaf – Plant Shopping Mobile App

A full-stack plant shopping mobile application built using **React Native (Expo)** for the frontend and **Node.js + Express + MongoDB** for the backend.

This app allows users to:

* ✅ Register
* ✅ Login
* ✅ View plants
* ✅ View plant details
* ✅ Add items to cart
* ✅ View cart
* ✅ Checkout

## 📱 Tech Stack

### Frontend

* React Native (Expo)
* Axios
* React Navigation (manual screen switching, no routing libraries)

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcryptjs

## 📂 Project Structure

GreenLeaf/
│
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.routes.js
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── App.js
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── PlantDetails.js
│   │   ├── Cart.js
│   │   └── Checkout.js
│   └── app.json
│
└── README.md


## ⚙️ Installation & Setup

### Clone the Repository

## 🚀 Backend Setup

Go to backend folder:

cd backend
npm install

Create a `.env` file:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Start backend:

node index.js

Server runs on:

http://localhost:5000


## 📱 Frontend Setup

Open new terminal:

cd frontend
npm install
npm start

Run on:

* Web (Chrome Dev Mode)
* Android Emulator
* Expo Go


## 🔐 Authentication Flow

* User registers with **name, email, password**
* Password is hashed using bcrypt
* Login verifies credentials
* User email is used for cart operations


## 🛒 Features

* Add plant to cart
* Cart linked with user email
* Checkout screen
* MongoDB stores user and cart data
* Clean mobile UI design


## 🎯 Project Status

✔ Fully functional authentication
✔ Cart system connected to backend
✔ MongoDB integrated
✔ Mobile responsive (tested in Chrome dev mobile mode)

## 👩‍💻 Author

Developed by Nusrat Jahan


## 📌 Future Improvements
- Payment integration
- Order history
- Admin panel
