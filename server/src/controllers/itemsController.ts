import { NextFunction, Request, Response } from "express";
import ItemModel, { IItem } from "../models/item-model";
import { IParams } from "../utils";
import ValidationError from "../exceptions/validation-error";

const PAGE_SIZE = 20;

export default class ItemsController {
  static async addOne(req: Request, res: Response, next: NextFunction) {
    const itemData = req.body.item as IItem;

    try {
      const existing = await ItemModel.findOne({ name: itemData.name });
      if (existing) {
        throw ValidationError.EntityAlreadyExists(
          "Item with such name already exists!"
        );
      }

      await ItemModel.create(itemData);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    const params = req.query as unknown as IParams;

    try {
      const items = await ItemModel.find({
        $or: [{ name: { $regex: params.search, $options: "i" } }],
      })
        .select("name minimum price")
        .sort({ name: "asc" })
        .skip((params.page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);
      const pagesTotal = Math.ceil((await ItemModel.find()).length / PAGE_SIZE);

      return res.status(200).json({ items, options: { pagesTotal } });
    } catch (e) {
      next(e);
    }
  }

  static async deleteOne(req: Request, res: Response, next: NextFunction) {
    const { id } = req.body;

    try {
      await ItemModel.deleteOne({ _id: id });

      return res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    const itemData = req.body.item as IItem;
    const itemId = req.body.id as string;

    try {
      await ItemModel.findByIdAndUpdate(itemId, itemData);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
