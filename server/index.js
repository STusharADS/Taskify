import express from "express";
import userRouter from "./routes/auth.routes.js";
import connectDB from "./config/db.js";
import noteRouter from "./routes/note.routes.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Load environment variables as early as possible
dotenv.config();


const app = express();
const PORT = process.env.PORT || 8000;

// CORS middleware FIRST
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Other middleware
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", userRouter)
app.use("/api/notes", noteRouter)

// Connect to MongoDB
connectDB();

// Basic route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});