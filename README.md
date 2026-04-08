# ImagePost

ImagePost is a full-stack photo sharing web application but mainly focused on backend learning purpose. It features a modern, responsive user interface and a secure backend API. 

## 🏗️ Architecture

This repository is organized as a monorepo containing both the frontend and backend applications:

- **`/Frontend`**: React SPA built with Vite.
- **`/Backend`**: Node.js & Express REST API powered by MongoDB.

### 🌐 Frontend Technologies
- **React.js** (via Vite)
- **React Router** for navigation
- **Axios** for API requests (configured for cross-origin credentials)
- **Context API** for centralized Authentication state management

### ⚙️ Backend Technologies
- **Node.js & Express.js**
- **MongoDB & Mongoose** for the database modeling
- **JWT (JSON Web Tokens)** stored in **HTTP-only Cookies** for secure, XSS-resistant authentication
- **Bcrypt** for password hashing
- **Multer** for multipart/form-data handling (image uploads)
- **ImageKit** for image handling and optimization

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (local or Atlas)
- ImageKit account and API keys

### 1. Environment Setup

**Backend `.env`:**
Create a `.env` file in the `/Backend` directory with the following variables:
```env
PORT=3000
MONGODB_URI=your_mongo_database_uri
JWT_SECRET=your_super_secret_jwt_key
# ImageKit configuration
IMAGEKIT_PRIVATE_KEY=your_private_key
```

### 2. Installation

Install dependencies for both projects. From the root directory:

```bash
cd Backend
npm install

cd ../Frontend
npm install
```

### 3. Running the Application

**Start the Backend server:**
```bash
cd Backend
node server.js
# Or use nodemon if installed: npm run dev
```

**Start the Frontend development server:**
```bash
cd Frontend
npm run dev
```

## 🔒 Security Best Practices
This project has recently been refactored to implement modern web security standards. Specifically, authentication utilizes **HTTP-Only Cookies** instead of `localStorage` for JWT persistence. This drastically reduces the surface area for Cross-Site Scripting (XSS) attacks.
