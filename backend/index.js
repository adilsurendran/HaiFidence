import mongoose from "mongoose";
import express from "express";
import cors from "cors"
import adminRoutes from "./routes/adminRoutes.js";
import authRouter from "./routes/authRoutes.js";

mongoose.connect("mongodb://localhost:27017/HairFidence")
.then(()=>console.log("✅ MongoDB connected"))

const server = express()

server.use(express.json())
server.use(cors({origin:"http://localhost:5173"}))
server.listen(8000,()=>console.log("🚀 Server running on port ")
)

server.use("/api/admin",adminRoutes)
server.use("/api/auth",authRouter)