# Productr - Full Stack Product Management Dashboard

A modern, responsive full-stack web application built for seamless product management. This application features a passwordless OTP authentication system, user-specific private dashboards, and dynamic image upload capabilities.

## Tech Stack

- **Frontend:** React.js, Vite, Vanilla CSS, Lucide React (Icons)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens), Passwordless OTP

## Features

- **Passwordless Authentication:** Secure login and signup flow using dynamic OTP generation.
- **Private Dashboards:** Each user has an isolated workspace containing only their products.
- **Product Management:** Complete CRUD functionality to add, edit, publish/unpublish, and delete products.
- **Image Handling:** Supports multi-image uploads rendered in a dynamic, interactive carousel.
- **Responsive UI:** Pixel-perfect design matching Figma specifications with smooth transitions and state handling.

---

## Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or Atlas URI)

---

### Environment Variables

Before running the project, you need to configure your environment variables. 

1. Navigate to the `server` directory.
2. Create a file named `.env` in the root of the `server` folder.
3. Add the following required variables:

```env
# server/.env

PORT=5000
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secure_jwt_secret_key
```

*(Note: If you are deploying the frontend, you will also need to add `VITE_API_URL=your_deployed_backend_url/api` to your hosting platform's environment variables.)*

---

### Running the Backend

Open a new terminal and navigate to the project directory:

```bash
# Navigate to the server folder
cd server

# Install dependencies
npm install

# Start the server (runs on port 5000 by default)
npm start
```
*If everything is configured correctly, you should see "MongoDB Connected" and "Server running on port 5000" in the console.*

---

### Running the Frontend

Open a second terminal window:

```bash
# Navigate to the client folder
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```
*The React application will automatically open in your default browser at `http://localhost:5173`.*

---

## Project Structure

```
├── client/                 # React Frontend (Vite)
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable UI components (Topbar, Sidebar, Modals)
│   │   ├── context/        # React Context API for State Management (Auth)
│   │   ├── pages/          # Full page layouts (Home, Login, Products)
│   │   ├── services/       # Axios API configurations
│   │   └── index.css       # Global styling and tokens
│   └── vercel.json         # Vercel deployment configuration
│
└── server/                 # Node.js Backend
    ├── config/             # Database connection logic
    ├── middleware/         # Custom Express middlewares (Auth protection)
    ├── models/             # Mongoose Data Schemas (User, Product)
    ├── routes/             # Express API Endpoints
    ├── server.js           # Main application entry point
    └── .env                # Environment variables (Do not commit to version control)
```
