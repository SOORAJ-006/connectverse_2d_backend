import { Router } from "express";
import { createRoom, joinRoom, removeUserFromRoom } from "../controller/rooms.controller";

const router = Router();

router.route('/').post(createRoom);
router.route('/:roomId/join').post(joinRoom);
router.route('/:roomId/user/:userId').delete(removeUserFromRoom);

export default router;

