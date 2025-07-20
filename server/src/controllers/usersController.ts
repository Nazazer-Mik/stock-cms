import { NextFunction, Request, Response } from "express";
import UserModel from "../models/user-model";
import { IParams } from "../utils";

export default class UsersController {
  static async get(req: Request, res: Response, next: NextFunction) {
    const PAGE_SIZE = 10;
    const params = req.query as unknown as IParams;
    console.log(params);
    console.log("PARAMS");

    try {
      const users = await UserModel.find({
        $or: [
          { name: { $regex: params.search, $options: "i" } },
          { email: { $regex: params.search, $options: "i" } },
        ],
      })
        .select("name email joined activated")
        .sort({ name: "asc" })
        .skip((params.page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);
      const pagesTotal = Math.ceil((await UserModel.find()).length / PAGE_SIZE);

      return res.status(200).json({ users, options: { pagesTotal } });
    } catch (e) {
      next(e);
    }
  }
}
