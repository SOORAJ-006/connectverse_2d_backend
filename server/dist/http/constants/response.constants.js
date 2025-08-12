"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectResponse = exports.successResponse = void 0;
exports.successResponse = {
    userCreated: "User registered successfully",
    roomCreated: "Room created successfully",
    //added
    userAddedToRoom: "User added to the room",
    //removed
    userRemovedFromRoom: 'User removed from the room',
    loginSuccessfull: "User login successfully",
};
exports.rejectResponse = {
    //exist
    userExists: "User already exists",
    emailExist: "Email already exists",
    userNameExist: "userName already exists",
    roomNameExist: 'roome with same name exists',
    userAlreadyExistInRoom: 'User already exist in the room',
    //required
    userNameRequired: 'User name is required',
    passwordRequired: 'password is required',
    //not found
    userNotFound: "User not found",
    unauthorizedUserNotFound: "Unauthorized: User not found",
    roomNotFound: 'Room not found',
    roomMemberNotFound: 'User not in the room',
    //exceded
    roomUserLimitReached: 'Room user limit reached',
    //invalid
    invalidRoomID: 'Invalid room ID',
    invalidUserID: 'Invalid user ID',
    notAdmin: 'You are not the room admin',
    serverError: "Internal server error",
    invalidCredentials: "Invalid credentials",
    userCountLimit: "Cannot afford more users than 10",
};
