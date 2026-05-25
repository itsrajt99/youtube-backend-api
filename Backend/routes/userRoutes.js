import express from 'express';
import { login, signUp, subscribe, updateProfile } from '../controllers/userControllers.js';
import { checkAuth } from '../middleware/authMiddleware.js';
const userRouter = express.Router();

userRouter.post("/signUp",signUp);
userRouter.post("/login",login);
userRouter.post("/update-profile",updateProfile);
userRouter.post("/subscribe",checkAuth,subscribe);

export default userRouter;