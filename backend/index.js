import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

import cors from "cors";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());
 const PORT=process.env.PORT || 5000;

connectDB();


app.get("/",(req,res)=>{
    res.send("Welcome to erp sys !!")
})


app.use("/api/auth",authRoutes);
app.use("/api/students", studentRoutes);

app.listen(PORT,()=>{
    console.log(`Server Running on PORT ${PORT}`);
});