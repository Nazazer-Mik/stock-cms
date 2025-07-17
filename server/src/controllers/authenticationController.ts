import { NextFunction, Request, Response } from "express";
import UserService from "../services/user-service";
import { AuthRequest } from "../middlewares/auth-middleware";
import TokenService from "../services/token-service";
import ApiError from "../exceptions/api-error";
import TokenModel from "../models/token-model";
import UserDTO from "../dtos/user-dto";
import UserModel from "../models/user-model";
import { Types } from "mongoose";

export default class AuthenticationController {
  static async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.cookies;

      if (!refreshToken) {
        throw ApiError.UnauthorizedError();
      }

      const payload = await TokenService.validateRefreshToken(refreshToken);
      const userToken = await TokenModel.findOne({ refreshToken });

      if (!payload || !userToken) {
        throw ApiError.UnauthorizedError();
      }

      const userFromDb = await UserModel.findOne({ _id: userToken.user });
      const userDTO = new UserDTO(userFromDb);

      const tokens = await TokenService.generateTokens(userDTO);
      await TokenService.saveToken(
        userFromDb?._id as Types.ObjectId,
        tokens.refreshToken
      );

      res.cookie("refreshToken", tokens.refreshToken, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      }); // 30 days

      res.status(200).json({ user: userDTO, accessToken: tokens.accessToken });
    } catch (e) {
      next(e);
    }
  }

  static async registration(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password } = req.body;

      await UserService.registration(name, email, password);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;

      const userData = await UserService.login(email, password);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true, // 30 days
      });

      return res.status(200).json({ ...userData, refreshToken: undefined });
    } catch (e) {
      next(e);
    }
  }

  static async logout(req: AuthRequest, res: Response, next: NextFunction) {
    const email = req.user?.email;

    try {
      if (email) {
        await TokenService.removeToken(email);
      }

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
