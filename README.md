# Student Career Exploration Dashboard

A full-stack web application designed to manage student registrations and explore their academic interests. It allows users to create an account, log in securely, and manage student records through an interactive dashboard.

Users can add, view, update, delete, search, and filter student information based on class and stream.

## Features

- User Signup and Login
- Secure user authentication using JWT
- Password hashing using bcryptjs
- Protected routes for authenticated users
- Add new student records
- View all registered students
- View individual student details
- Edit student information
- Delete student records
- Search students by name
- Filter students by class and stream
- Separate views for Class XI and Class XII
- Dashboard with student statistics
- Responsive sidebar navigation
- User-specific student record management
- MongoDB database integration
- Toast notifications for user feedback

## Technologies Used

### Frontend
- React.js
- React Router DOM
- Axios
- React Toastify
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Student Information

The application collects the following student information:

- **Student Name**
- **Class:** XI or XII
- **Stream:**
  - Science PCM
  - Science PCB
  - Commerce
  - Arts/Humanities
- **Areas of Interest:** Coding, Sports, Design, etc.

## Live Demo

- **Frontend:** https://student-career-dashboard-seven.vercel.app/login
- **Backend API:** https://student-career-dashboard.onrender.com

## GitHub Repository

https://github.com/Prince9559/Student-Career-Dashboard

## Project Structure

```text
Student-Career-Dashboard/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Student.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Prince9559/Student-Career-Dashboard.git
```

Navigate to the project directory:

```bash
cd Student-Career-Dashboard
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd Student-Career-Dashboard/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the React application:

```bash
npm start
```

Frontend runs locally at:

`http://localhost:3000`

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Student Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Get all students of the logged-in user |
| GET | `/api/students/:id` | Get a single student |
| PUT | `/api/students/:id` | Update student information |
| DELETE | `/api/students/:id` | Delete a student |

**Note:** All student management endpoints require JWT authentication through the Authorization header.

## Screenshots

Application screenshots will be added here.

Suggested screenshots:
- Login Page
- Signup Page
- Dashboard Overview
- Add Student Form
- Registered Students List
- Search and Filter Functionality

## Challenges Faced

During development, I worked on solving the following challenges:

- Connecting the React frontend with the Express.js backend.
- Integrating MongoDB Atlas with the backend application.
- Implementing secure authentication using JWT.
- Hashing user passwords using bcryptjs.
- Creating protected routes for authenticated users.
- Managing student records through REST APIs.
- Implementing search and filter functionality.
- Deploying the backend on Render and frontend on Vercel.
- Configuring environment variables for deployment.

## Future Improvements

- Career recommendations based on student interests.
- Student profile management.
- More detailed career exploration tools.
- Additional career-related resources and guidance.

## Author

**Prince Kumar**

- GitHub: https://github.com/Prince9559
- Portfolio: https://portfolio-gray-tau-95.vercel.app/

---

This project was developed as part of the **Student Career Exploration Dashboard Assignment**.