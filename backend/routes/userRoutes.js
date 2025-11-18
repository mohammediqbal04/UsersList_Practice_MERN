import {  details, login, register, updateUser, updateBlockStatus } from "../controller/userController.js";
import express from "express";
import { authMiddleware } from "../middlewear/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login" , login);
router.get("/userDetails", authMiddleware, details);
router.put("/updateUser/:id", authMiddleware, updateUser);
router.put("/updateBlockStatus/:id", authMiddleware, updateBlockStatus);

export default router;