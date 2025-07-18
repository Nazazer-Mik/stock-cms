import { NextFunction, Request, Response } from "express";
import UserModel from "../models/user-model";

export default class UsersController {
  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await UserModel.find().select(
        "name email joined activated"
      );
      return res.status(200).json(users);
    } catch (e) {
      next(e);
    }
  }
}
