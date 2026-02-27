import express from 'express';
import { registerUser } from '../controllers/user.js';

export const userRouter = express.Router();

userRouter.post('/register', registerUser);