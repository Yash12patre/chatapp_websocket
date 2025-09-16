import express from "express";
import {checkAuth, login , logout, signup, updateProfile} from "../controller/auth.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js";

const messageRoutes = express.Router();

messageRoutes.post("/signup", signup);
messageRoutes.post("/login", login);
messageRoutes.post("/logout", logout);

messageRoutes.put("/update-profile", protectRoute, updateProfile);

messageRoutes.get("/check", protectRoute, checkAuth);

export default messageRoutes;