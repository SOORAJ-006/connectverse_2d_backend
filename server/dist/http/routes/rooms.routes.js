"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const rooms_controller_1 = require("../controller/rooms.controller");
const router = (0, express_1.Router)();
router.route('/').post(rooms_controller_1.createRoom);
router.route('/:roomId/join').post(rooms_controller_1.joinRoom);
router.route('/:roomId/user/:userId').delete(rooms_controller_1.removeUserFromRoom);
exports.default = router;
