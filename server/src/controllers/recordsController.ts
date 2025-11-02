import { NextFunction, Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth-middleware";
import ItemModel, { IItem } from "../models/item-model";
import RecordModel from "../models/record-model";

const PAGE_SIZE = 10;

export default class RecordsController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    const page = req.query.page as unknown as number;

    try {
      const records = await RecordModel.find()
        .select("agent completed missing")
        .sort({ completed: "desc" })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);

      const pagesTotal = Math.ceil(
        (await RecordModel.find()).length / PAGE_SIZE
      );

      const itemsTotal = await ItemModel.countDocuments({});

      res.status(200).json({ records, pagesTotal, itemsTotal });
    } catch (e) {
      next(e);
    }
  }

  static async getOne(req: Request, res: Response, next: NextFunction) {
    const _id = req.params._id;

    try {
      const record = (await RecordModel.find({ _id }))[0];

      res.status(200).json(record);
    } catch (e) {
      next(e);
    }
  }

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

  static async deleteOne(req: Request, res: Response, next: NextFunction) {
    const _id = req.params._id;

    try {
      await RecordModel.deleteOne({ _id });

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
