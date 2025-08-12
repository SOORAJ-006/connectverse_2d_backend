import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken";
import { JwtPayload } from "jsonwebtoken";
import dotenv from 'dotenv'

import { HttpStatusCodes } from "../constants/statusCode.constants"
import handleResponse from "../utils/handleResponse.utils";

dotenv.config();

export interface CustomJwtPayload extends JwtPayload {
  id: string;
  userName?: String,
  email?: string;
}

const tokenValidation = async (req:Request, res: Response, next: NextFunction) => {
  try {

    const token = req.headers['authorization']?.split(' ')[1];

    if(!token)
      return handleResponse(res, HttpStatusCodes.UNAUTHORIZED, "Token not found" , null);

    const secret = process.env.PRODUCTION_SECRET!

    const decoded = jwt.verify(token, secret);

    // req.user = decoded ;
    (req as any).user = decoded;

    next();
    
  } catch (err: any) {
    return res.status(HttpStatusCodes.UNAUTHORIZED).json({statusCode: HttpStatusCodes.UNAUTHORIZED, message:"Invalid or expired token" ,error: err.message})
  }
}

declare module "express-serve-static-core" {
  interface Request {
    user?: CustomJwtPayload; // Adjust the type based on your decoded token structure
  }
}

export default tokenValidation;