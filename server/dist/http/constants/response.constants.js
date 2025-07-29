"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectResponse = exports.successResponse = void 0;
exports.successResponse = {
    userCreated: 'User created successfully',
    loginSuccessfull: 'User login successfully'
};
exports.rejectResponse = {
    userExists: 'User already exists',
    serverError: 'Internal server error',
    userNotFound: 'User not found',
    invalidCredentials: 'Invalid credentials'
};
