"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeUserFromRoom = exports.joinRoom = exports.createRoom = void 0;
const handleResponse_utils_1 = __importDefault(require("../utils/handleResponse.utils"));
const statusCode_constants_1 = require("../constants/statusCode.constants");
const response_constants_1 = require("../constants/response.constants");
const room_model_1 = __importDefault(require("../models/room.model"));
const roomMember_model_1 = __importDefault(require("../models/roomMember.model"));
const mongoose_1 = __importDefault(require("mongoose"));
const data_constant_1 = require("../constants/data.constant");
//POST - api/rooms
const createRoom = async (req, res, next) => {
    const roomName = req.body.roomName;
    try {
        if (!req.user)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, response_constants_1.rejectResponse.unauthorizedUserNotFound);
        //existing name
        const existingRoom = await room_model_1.default.findOne({ room_name: roomName });
        if (existingRoom)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.roomNameExist);
        //create new room
        const createdRoom = await room_model_1.default.create({
            room_name: roomName,
            admin_id: new mongoose_1.default.Types.ObjectId(req.user.id)
        });
        //add admin roomMember
        await roomMember_model_1.default.create({
            room_id: new mongoose_1.default.Types.ObjectId(createdRoom._id),
            user_id: new mongoose_1.default.Types.ObjectId(req.user.id)
        });
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CREATED, response_constants_1.successResponse.roomCreated, { id: createdRoom._id, roomName: createdRoom.room_name, adminId: createdRoom.admin_id });
    }
    catch (error) {
        next(error);
    }
};
exports.createRoom = createRoom;
//POST - /api/rooms/:roomId/join
const joinRoom = async (req, res, next) => {
    try {
        if (!req.user)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, response_constants_1.rejectResponse.unauthorizedUserNotFound);
        const userId = req.user.id;
        const { roomId } = req.params;
        // Validate roomId
        if (!mongoose_1.default.Types.ObjectId.isValid(roomId))
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, "Invalid room ID");
        // Check room existence and member count in one query
        const [room, memberCount, userExists] = await Promise.all([
            room_model_1.default.findById(roomId).lean(), // Check if room exists
            roomMember_model_1.default.countDocuments({ room_id: roomId }), // Count members in the room
            roomMember_model_1.default.findOne({ room_id: roomId, user_id: userId }).lean(), // Check if user is already in room
        ]);
        // Room doesn't exist
        if (!room)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.NOT_FOUND, response_constants_1.rejectResponse.roomNotFound);
        // User already in room
        if (userExists)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.userAlreadyExistInRoom);
        // Check room member limit
        if (memberCount >= data_constant_1.commonData.roomUserMaxCount)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.roomUserLimitReached);
        //create a new user in room
        await roomMember_model_1.default.create({
            room_id: new mongoose_1.default.Types.ObjectId(roomId),
            user_id: new mongoose_1.default.Types.ObjectId(userId)
        });
        //success response
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.OK, response_constants_1.successResponse.userAddedToRoom);
    }
    catch (error) {
        next(error);
    }
};
exports.joinRoom = joinRoom;
//DELETE /api/rooms/:roomId/users/:userId
const removeUserFromRoom = async (req, res, next) => {
    try {
        const { roomId, userId } = req.params;
        // Validate roomId and userId
        if (!mongoose_1.default.Types.ObjectId.isValid(roomId)) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, response_constants_1.rejectResponse.invalidRoomID);
        }
        if (!mongoose_1.default.Types.ObjectId.isValid(userId)) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, response_constants_1.rejectResponse.invalidUserID);
        }
        // Check if user is authenticated
        if (!req.user) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, response_constants_1.rejectResponse.unauthorizedUserNotFound);
        }
        const adminId = req.user.id;
        // Convert IDs to ObjectId
        const roomObjectId = new mongoose_1.default.Types.ObjectId(roomId);
        const userObjectId = new mongoose_1.default.Types.ObjectId(userId);
        const adminObjectId = new mongoose_1.default.Types.ObjectId(adminId);
        // Check room existence and admin rights concurrently
        const [room, updatedMember] = await Promise.all([
            room_model_1.default.findById(roomObjectId).lean(), // Check room existence and admin
            // Atomically check and update RoomMember
            roomMember_model_1.default.findOneAndUpdate({ room_id: roomObjectId, user_id: userObjectId, is_removed: false }, { is_removed: true }, { new: true, lean: true }),
        ]);
        // Room doesn't exist
        if (!room) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.NOT_FOUND, response_constants_1.rejectResponse.roomNotFound);
        }
        // Check if user is admin
        if (room.admin_id.toString() !== adminObjectId.toString()) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, response_constants_1.rejectResponse.notAdmin);
        }
        // RoomMember doesn't exist or is already removed
        if (!updatedMember) {
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.NOT_FOUND, response_constants_1.rejectResponse.roomMemberNotFound);
        }
        // Success response
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.OK, response_constants_1.successResponse.userRemovedFromRoom, {
            roomMember: updatedMember,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.removeUserFromRoom = removeUserFromRoom;
