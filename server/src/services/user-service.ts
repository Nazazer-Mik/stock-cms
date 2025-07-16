import ValidationError from "../exceptions/validation-error";
import UserModel from "../models/user-model";
import bcrypt from "bcrypt";

class UserService {
  async registration(name: string, email: string, password: string) {
    const candidate = await UserModel.findOne({ email });
    if (candidate) {
      throw ValidationError.InvalidUserField(
        "User with such email already exists."
      );
    }

    const hash = await bcrypt.hash(password, 5);

    const user = await UserModel.create({ name, email, hash });
  }
}
