import mongoose from "mongoose";
import express from "express";
import cors from "cors"
import adminRoutes from "./routes/adminRoutes.js";
import authRouter from "./routes/authRoutes.js";
import path from "path";
import commonRouter from "./routes/commonRoutes.js";
import NgoRoutes from "./routes/ngoRoutes.js";

mongoose.connect("mongodb://localhost:27017/HairFidence")
.then(()=>console.log("✅ MongoDB connected"))

const server = express()

server.use(express.json())
server.use(cors({origin:"http://localhost:5173"}))
server.listen(8000,()=>console.log("🚀 Server running on port ")
)

server.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

server.use("/api/admin",adminRoutes)
server.use("/api/auth",authRouter)
server.use("/api/commonapis",commonRouter)
server.use("/api/ngo",NgoRoutes)