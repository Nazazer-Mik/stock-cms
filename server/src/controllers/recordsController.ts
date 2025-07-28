import { NextFunction, Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth-middleware";
import { IItem } from "../models/item-model";
import RecordModel from "../models/record-model";

export default class RecordsController {
  static async createOne(req: AuthRequest, res: Response, next: NextFunction) {
    const userName = req.user?.name;
    const items = req.body.items as (IItem & { current: number })[];

    try {
      let missing = 0;
      items.forEach((item) => {
        if (item.current < item.minimum) {
          missing += 1;
        }
      });

      await RecordModel.create({ agent: userName, missing, items });

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
