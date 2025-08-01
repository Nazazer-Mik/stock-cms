import { NextFunction, Request, Response } from "express";
import ApiError from "../exceptions/api-error";
import TokenService from "../services/token-service";
import UserDTO from "../dtos/user-dto";

export interface AuthRequest extends Request {
  user?: UserDTO;
}

export default async function AuthMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader) {
      return next(ApiError.UnauthorizedError());
    }

    const accessToken = authorizationHeader.split(" ")[1];
    if (!accessToken) {
      return next(ApiError.UnauthorizedError());
    }

    const userData = (await TokenService.validateAccessToken(
      accessToken
    )) as UserDTO;

    if (!userData) {
      return next(ApiError.UnauthorizedError());
    }

    req.user = {
      ...userData,
    };
    next();
  } catch (e) {
    return next(ApiError.UnauthorizedError());
  }
}
