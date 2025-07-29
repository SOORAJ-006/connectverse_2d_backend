import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../../prisma/client.prisma';
import handleResponse from '../utils/handleResponse.utils';
import { HttpStatusCodes } from '../constants/statusCode.constants';
import { rejectResponse, successResponse } from '../constants/response.constants';
import { userRegistrationValidation } from '../utils/validation.utils';

export const registration = async (req: Request,res: Response,next: NextFunction) => {

  try {
    // console.log(req.body);
    
    const {error} = userRegistrationValidation.validate(req.body, {abortEarly: true})
    if(error){
      console.log(error);
      return handleResponse(res, HttpStatusCodes.BAD_REQUEST, error.details[0].message, null)
    }
    const { userName, password, email } = req.body;
  
    const hashedPassword = await bcrypt.hash(password, 10);
  
    const existingUser = await prisma.user.findUnique({where: {email}}) 
  
    if(existingUser)
      return handleResponse(res, HttpStatusCodes.CONFLICT, rejectResponse.userExists , null);
  
    const user = await prisma.user.create({
      data: {user_name: userName,email,password: hashedPassword}
    })
  
    return handleResponse(res, HttpStatusCodes.CREATED, successResponse.userCreated , user);
  } catch (error){
    next(error)
  }
};

export const login = async (req: Request, res:Response, next: NextFunction) => {
  const {email, password} = req.body;
  try {
    const user = await prisma.user.findUnique({where: {email}});
    if(!user)
      return handleResponse(res, HttpStatusCodes.NOT_FOUND, rejectResponse.userNotFound, null);

    const verifiedUser =  bcrypt.compare(password, user.password);
    if(!verifiedUser)
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, rejectResponse.invalidCredentials, null);

    const payload = {id: user.id,name: user.user_name,email: user.email}
  
    const token = jwt.sign(payload, process.env.PRODUCTION_SECRET as string, {
      expiresIn: '1d'
    });

    const resData = {user,token}

    return handleResponse(res, HttpStatusCodes.OK, successResponse.loginSuccessfull, resData)

  } catch (error) {
    next(error)
  }

}