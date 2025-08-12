import type { Request, Response, NextFunction } from "express";
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();

import User from "../models/user.model";
import { userRegistrationValidation } from "../utils/validation.utils";
import handleResponse from "../utils/handleResponse.utils";
import { HttpStatusCodes } from "../constants/statusCode.constants";
import { rejectResponse, successResponse } from "../constants/response.constants";

export const resgistration = async(req:Request , res:Response, next:NextFunction) => {
  
  try {
    const {error , value} = userRegistrationValidation.validate(req.body, {abortEarly : true});
    if(error)
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, error.message); 
    
    const {email, userName, password} = value;
    
    //check for exisisting email and username
    const existingUser =  await User.findOne({ $or: [{ email }, { user_name: userName }]});
    if(existingUser){
      if(existingUser.email === email)
        return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.emailExist);
      if(existingUser.user_name === userName)
        return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.userNameExist);
    }

    //hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    //create new user
    const createdUser = await User.create({email, user_name: userName, password: hashedPassword})

    //send success response
    return handleResponse(res, HttpStatusCodes.CREATED, successResponse.userCreated, {id: createdUser._id.toString()});

  } catch (error) {
    next(error)
  }
}

export const login = async(req:Request, res:Response, next:NextFunction) => {
  try {
    const {userName, password} = req.body;
    if(!userName)
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, rejectResponse.userNameRequired);

    if(!password)
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, rejectResponse.passwordRequired);

    const existingUser = await User.findOne({user_name: userName});
    if(!existingUser)
      return handleResponse(res, HttpStatusCodes.NOT_FOUND, rejectResponse.userNotFound);

    //compare password 
    const isCorrectPass = await bcrypt.compare(password, existingUser.password);
    if(!isCorrectPass)
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, 'Incorrect password');

    //verify the secret from env
    if(!process.env.PRODUCTION_SECRET)
      throw new Error("PRODUCTION_SECRET is not loaded from the env");
      
    //create token
    const token = await jwt.sign({id: existingUser._id ,name: existingUser.user_name,email: existingUser.email}, process.env.PRODUCTION_SECRET, {expiresIn: '1d'});

    const resData = {
      token,
      user: {
        id: existingUser._id,
        email: existingUser.email,
        userName: existingUser.user_name
      }
    }

    //success response
    return handleResponse(res, HttpStatusCodes.OK, successResponse.loginSuccessfull, resData)

  } catch (error) {
    next(error)
  }
}