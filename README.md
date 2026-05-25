# YouTube Backend Clone

A scalable YouTube-inspired backend application built using the MERN stack backend technologies. This project provides RESTful APIs for user authentication, video management, comments, and channel-related functionalities with secure JWT authentication and Cloudinary media handling.

---

# Features

- User Authentication & Authorization
- JWT Token Based Login System
- Secure Password Hashing using bcryptjs
- User Profile Management
- Video Upload & Management
- Comment System
- MongoDB Database Integration
- Cloudinary Image Storage
- RESTful API Architecture
- MVC Folder Structure
- Middleware Based Authentication
- Environment Variable Security
- Scalable Backend Structure

---

# Tech Stack

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication
- JWT (jsonwebtoken)
- bcryptjs

## Media Storage
- Cloudinary

## Other Tools
- dotenv
- cors
- express-fileupload
- nodemon

---

# Project Structure

```bash
backend/
│
├── config/
│   ├── cloudinary.js
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   ├── videoController.js
│   └── commentController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── userModel.js
│   ├── videoModel.js
│   └── commentModel.js
│
├── routes/
│   ├── userRoutes.js
│   ├── videoRoutes.js
│   └── commentRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

# Models

## User Model
The User model handles:
- User Registration
- Login Authentication
- Channel Information
- Profile Logo Upload
- Password Encryption

### Fields
- email
- password
- channelName
- phone
- logoUrl
- logoId

---

## Video Model
The Video model handles:
- Video Details
- Thumbnail Storage
- Video Metadata
- User Video Association

### Fields
- title
- description
- videoUrl
- thumbnailUrl
- category
- userId
- views

---

## Comment Model
The Comment model manages:
- User Comments
- Video Comments
- Comment Relationships

### Fields
- comment
- userId
- videoId

---

# Authentication

JWT Authentication is implemented for secure user access.

## Features
- Signup Authentication
- Login Authentication
- Protected Routes
- Token Verification
- Password Hashing with bcryptjs





