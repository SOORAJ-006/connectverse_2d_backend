import { Router } from "express";
import { login, registration } from '../controller/user.controller';

const router = Router();

router.route('/register').post(registration);
router.route('/login').post(login)

export default router;
