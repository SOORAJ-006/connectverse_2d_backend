import { Response } from "express"

export default function handleResponse(res: Response, status: number, message: string, data: any) {
  return res.status(status).json({statusCode: status, message, data})
}