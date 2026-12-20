const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

const authMiddleware = require("./middleware/authMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Career Dashboard API is running"
    });
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Protected Student Routes
app.use("/api/students", authMiddleware, studentRoutes);

// Error Middleware
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is missing in .env");
        process.exit(1);
    }

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();