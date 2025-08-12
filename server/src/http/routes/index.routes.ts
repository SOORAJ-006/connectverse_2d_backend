import express from "express";
const router = express.Router();

import authRoutes from './auth.routes'
import roomRoutes from './rooms.routes'
import tokenValidation from "../middleware/tokenValidation.middleware";

router.use('/auth', authRoutes);
router.use('/rooms',tokenValidation, roomRoutes);


export default router