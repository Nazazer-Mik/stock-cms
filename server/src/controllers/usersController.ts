import { NextFunction, Request, Response } from "express";
import UserModel from "../models/user-model";
import { IParams } from "../utils";
import WhiteListModel from "../models/whitelist-model";
import { AuthRequest } from "../middlewares/auth-middleware";
import ValidationError from "../exceptions/validation-error";

const PAGE_SIZE = 10;

export default class UsersController {
  static async get(req: Request, res: Response, next: NextFunction) {
    const params = req.query as unknown as IParams;

    try {
      const users = await UserModel.find({
        $or: [
          { name: { $regex: params.search, $options: "i" } },
          { email: { $regex: params.search, $options: "i" } },
        ],
      })
        .select("name email joined activated lastLogin")
        .sort({ name: "asc" })
        .skip((params.page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);
      const pagesTotal = Math.ceil((await UserModel.find()).length / PAGE_SIZE);

      return res.status(200).json({ users, options: { pagesTotal } });
    } catch (e) {
      next(e);
    }
  }

  static async getWhitelist(req: Request, res: Response, next: NextFunction) {
    const params = req.query as unknown as IParams;

    try {
      const emails = await WhiteListModel.find({
        $or: [{ email: { $regex: params.search, $options: "i" } }],
      })
        .select("email addedBy dateAdded")
        .sort({ email: "asc" })
        .skip((params.page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);
      const pagesTotal = Math.ceil(
        (await WhiteListModel.find()).length / PAGE_SIZE
      );

      return res.status(200).json({ emails, options: { pagesTotal } });
    } catch (e) {
      next(e);
    }
  }

  static async addWhitelist(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    const { email } = req.body;
    const user = req.user;

    try {
      const existing = await WhiteListModel.findOne({ email });
      if (existing) {
        throw ValidationError.EntityAlreadyExists(
          "This email is already in whitelist!"
        );
      }

      await WhiteListModel.create({ email, addedBy: user?.name });

      return res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async deleteWhitelist(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    const { email } = req.body;

    try {
      await WhiteListModel.deleteOne({ email });

      return res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
