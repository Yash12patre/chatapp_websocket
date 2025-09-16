import express from "express"
import authRotues from "./src/routes/auth.route.js "
import dotenv from "dotenv";
import connect from "./src/lib/db.js";
import cookieParser from "cookie-parser";
import messageRoutes from "./src/routes/message.route.js";
import cors from "cors";
import path from "path";
import {app,server} from "./src/lib/socket.js"

dotenv.config();

const PORT= process.env.PORT

const __dirname = path.resolve();

connect();
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());

app.use(
    cors({
      origin: "http://localhost:5173", 
      credentials: true, 
    })
  );

app.use(express.json({ limit: "10mb" })); // Increase JSON payload limit
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use("/api/auth", authRotues);
app.use("/api/messages", messageRoutes);


if (process.env.NODE_ENV === "yashyash") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
} 

server.listen(PORT,()=>{
    console.log(`backend is running on ${PORT}`);
})