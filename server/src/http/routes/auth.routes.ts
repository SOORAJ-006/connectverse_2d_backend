import { Router } from "express";
import { login, resgistration } from "../controller/auth.controller";

const router = Router();

router.route('/register').post(resgistration)
router.route('/login').post(login)

export default router;

