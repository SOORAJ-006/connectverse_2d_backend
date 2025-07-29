import { Request, Response } from "express"
import { HttpStatusCodes } from "../constants/statusCode.constants"
import { rejectResponse } from "../constants/response.constants"

export default async function handleError(error: any, req: Request, res: Response) {
  return res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
    statusCode: HttpStatusCodes.INTERNAL_SERVER_ERROR,
    message: rejectResponse.serverError,
    error: error.message
  })
}