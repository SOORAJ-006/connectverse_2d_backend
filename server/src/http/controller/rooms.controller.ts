import { NextFunction, Request, Response } from "express";

import handleResponse from "../utils/handleResponse.utils";
import { HttpStatusCodes } from "../constants/statusCode.constants";
import { rejectResponse, successResponse } from "../constants/response.constants";
import Room from "../models/room.model";
import RoomMember from "../models/roomMember.model";
import mongoose from "mongoose";
import { commonData } from "../constants/data.constant";


//POST - api/rooms
export const createRoom = async(req:Request, res:Response, next:NextFunction) => {
  const roomName = req.body.roomName;
  try {
    if(!req.user)
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, rejectResponse.unauthorizedUserNotFound);

    //existing name
    const existingRoom = await Room.findOne({room_name: roomName});
    if(existingRoom)
      return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.roomNameExist);

    //create new room
    const createdRoom = await Room.create({
      room_name: roomName, 
      admin_id: new mongoose.Types.ObjectId(req.user.id)
    });

    //add admin roomMember
    await RoomMember.create({
      room_id: new mongoose.Types.ObjectId(createdRoom._id),
      user_id: new mongoose.Types.ObjectId(req.user.id)
    })

    return handleResponse(res, HttpStatusCodes.CREATED, successResponse.roomCreated, {id: createdRoom._id , roomName: createdRoom.room_name, adminId: createdRoom.admin_id});

  } catch (error) {
    next(error)
  }
} 

//POST - /api/rooms/:roomId/join
export const joinRoom = async(req:Request, res:Response, next:NextFunction) => {
  try {
    if(!req.user)
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, rejectResponse.unauthorizedUserNotFound);

    const userId = req.user.id;
    const {roomId} = req.params;

    // Validate roomId
    if (!mongoose.Types.ObjectId.isValid(roomId)) 
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, "Invalid room ID");
    

    // Check room existence and member count in one query
    const [room, memberCount, userExists] = await Promise.all([
      Room.findById(roomId).lean(), // Check if room exists
      RoomMember.countDocuments({ room_id: roomId }), // Count members in the room
      RoomMember.findOne({ room_id: roomId, user_id: userId }).lean(), // Check if user is already in room
    ]);

    // Room doesn't exist
    if (!room) 
      return handleResponse(res, HttpStatusCodes.NOT_FOUND, rejectResponse.roomNotFound);

    // User already in room
    if (userExists) 
      return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.userAlreadyExistInRoom);

    // Check room member limit
    if (memberCount >= commonData.roomUserMaxCount)
      return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.roomUserLimitReached);

    //create a new user in room
    await RoomMember.create({
      room_id: new mongoose.Types.ObjectId(roomId),
      user_id: new mongoose.Types.ObjectId(userId)
    })

    //success response
    return handleResponse(res, HttpStatusCodes.OK, successResponse.userAddedToRoom)

  } catch (error) {
    next(error)
  }
}

//DELETE /api/rooms/:roomId/users/:userId

export const removeUserFromRoom = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { roomId, userId } = req.params;

    // Validate roomId and userId
    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, rejectResponse.invalidRoomID);
    }
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, rejectResponse.invalidUserID);
    }

    // Check if user is authenticated
    if (!req.user) {
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, rejectResponse.unauthorizedUserNotFound);
    }

    const adminId = req.user.id;

    // Convert IDs to ObjectId
    const roomObjectId = new mongoose.Types.ObjectId(roomId);
    const userObjectId = new mongoose.Types.ObjectId(userId);
    const adminObjectId = new mongoose.Types.ObjectId(adminId);

    // Check room existence and admin rights concurrently
    const [room, updatedMember] = await Promise.all([
      Room.findById(roomObjectId).lean(), // Check room existence and admin
      // Atomically check and update RoomMember
      RoomMember.findOneAndUpdate(
        { room_id: roomObjectId, user_id: userObjectId, is_removed: false },
        { is_removed: true },
        { new: true, lean: true }
      ),
    ]);

    // Room doesn't exist
    if (!room) {
      return handleResponse(res, HttpStatusCodes.NOT_FOUND, rejectResponse.roomNotFound);
    }

    // Check if user is admin
    if (room.admin_id.toString() !== adminObjectId.toString()) {
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, rejectResponse.notAdmin);
    }

    // RoomMember doesn't exist or is already removed
    if (!updatedMember) {
      return handleResponse(res, HttpStatusCodes.NOT_FOUND, rejectResponse.roomMemberNotFound);
    }

    // Success response
    return handleResponse(res, HttpStatusCodes.OK, successResponse.userRemovedFromRoom, {
      roomMember: updatedMember,
    });
  } catch (error) {
    next(error);
  }
};