# Student Career Exploration Dashboard

A web-based application that helps manage student registrations and explore their career interests. Users can register, log in, add student information, update records, delete records, and filter students based on class and stream.

## Features

- User Signup and Login
- Secure authentication using JWT
- Add new student records
- View all registered students
- Edit student information
- Delete student records
- Search students by name
- Filter students by class and stream
- Separate views for Class XI and Class XII
- Dashboard with student statistics
- Responsive sidebar navigation
- MongoDB database integration

## Technologies Used

**Frontend**
- React.js
- React Router DOM
- Axios
- React Toastify
- CSS3

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Deployment**
- Backend: Render
- Frontend: Vercel (to be added)

## Student Information

The application collects:

- Student Name
- Class (XI / XII)
- Stream (Science PCM, Science PCB, Commerce, Arts/Humanities)
- Areas of Interest

## Project Structure

```text
Student-Career-Dashboard/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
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
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Prince9559/Student-Career-Dashboard.git
```

```bash
cd Student-Career-Dashboard
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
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

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Student Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a single student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Student endpoints require JWT authentication.

## Live Demo

- Backend API: https://student-career-dashboard.onrender.com
- Frontend: To be added after deployment.

## Screenshots

Screenshots of the application will be added here.

## Challenges Faced

- Connecting React frontend with Express backend.
- Integrating MongoDB Atlas with the backend.
- Implementing JWT-based authentication.
- Creating protected routes for authenticated users.
- Implementing search and filter functionality.
- Deploying the backend on Render.

## Future Improvements

- Career recommendations based on student interests.
- Student profile management.
- More detailed career exploration tools.

## Author

**Prince Kumar**

GitHub: https://github.com/Prince9559

---

This project was developed as part of a Student Career Exploration Dashboard assignment.