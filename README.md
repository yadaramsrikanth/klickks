# MERN Authentication Project

This project is a simple authentication system built with **React.js** for the frontend and **Node.js** for the backend using **SQLite** as the database. Users can register, login, and access protected content. Authentication is managed using **JWT stored in cookies**.

---

## Features
- User registration with email and password (hashed using **bcrypt**)  
- User login with JWT authentication  
- Protected routes: only logged-in users can access content  
- Redirect logic: logged-in users cannot access login/register pages; logged-out users cannot access home/dashboard  
- Logout clears JWT cookie and redirects to login  

---

## Technologies Used
- **Frontend:** React.js, React Router DOM, js-cookie  
- **Backend:** Node.js, Express.js, SQLite3, bcrypt, jsonwebtoken, cors  
- **Other:** Client-side validation, protected routes  

---

## Project Structure

**Backend folder**
- `controllers/` → authController.js (register & login logic)  
- `routes/` → authRoutes.js  
- `database/` → SQLite database file  
- `index.js` → main server file  
- `package.json`  
- `.env` → PORT, JWT_SECRET  

**Frontend folder**
- `public/` → _redirects (Netlify SPA routing)  
- `src/pages/` → Login, Register, Home  
- `src/components/` → Navbar, ProtectedRoute, etc.  
- `src/App.js`  
- `package.json`  

---

## Setup Instructions

### Backend
1. Navigate to backend folder:
```bash
cd backend

2.Install dependencies:
npm install

3.Create a .env file:
PORT=5000
JWT_SECRET=your_secret_key

4.Start the server:
npm start
Runs on http://localhost:5000

Frontend

1.Navigate to frontend folder:
cd frontend

2.Install dependencies:
npm install

3.Start development server:
npm start
Runs on http://localhost:3000

Authentication Flow

Register: Users create an account with email & password (passwords hashed with bcrypt)

Login: Users login and receive JWT stored in cookies

Protected Routes:

Logged-in users can access Home/Dashboard

Logged-out users redirected to Login

Logged-in users cannot access Login/Register

Logout: Clears JWT cookie and redirects to Login

Database Schema

Table: users

id INTEGER PRIMARY KEY AUTOINCREMENT

email TEXT UNIQUE NOT NULL

password TEXT NOT NULL (hashed)

Deployment Notes

Frontend: Deploy on Netlify. Ensure _redirects exists in frontend/public:

/* /index.html 200


Backend: Deploy on Render, Railway, or any Node.js hosting

Use React Router <Link> or useNavigate() for internal navigation

How to Run / Test

Clone the project

Navigate to backend and frontend folders separately

Install dependencies and start backend & frontend

Register a new user, login, access Home/Dashboard, and test logout




