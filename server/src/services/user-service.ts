import ValidationError from "../exceptions/validation-error";
import UserModel from "../models/user-model";
import bcrypt from "bcrypt";
import CredentialsValidator from "./cred-val-service";
import TokenService from "./token-service";
import UserDTO from "../dtos/user-dto";
import ApiError from "../exceptions/api-error";
import WhiteListModel from "../models/whitelist-model";

class UserService {
  static async registration(name: string, email: string, password: string) {
    const candidate = await UserModel.findOne({ email });
    if (candidate) {
      throw ValidationError.InvalidUserField(
        "User with such email already exists."
      );
    }

    const record = await WhiteListModel.findOne({ email });
    if (!record) {
      throw ValidationError.InvalidUserField(
        "This email address is not in the whitelist."
      );
    }

    CredentialsValidator.validateRegister({ name, email, password });

    const hash = await bcrypt.hash(password, 5);
    const user = await UserModel.create({ name, email, password: hash });
    await TokenService.saveToken(user._id, "");
  }

  static async login(email: string, password: string) {
    const genericCredError = "Incorrect email or password. Please try again.";

    // Check email exists
    const candidate = await UserModel.findOne({ email });
    if (!candidate) {
      throw ValidationError.InvalidUserField(
        "User with such email doesn't exist."
      );
    }

    // Check credentials comply with syntax
    try {
      CredentialsValidator.validateLogin({ email, password });
    } catch (e) {
      if (e instanceof ValidationError) {
        throw ValidationError.InvalidUserField(genericCredError);
      }
    }

    // Check passwords match
    const passwordsMatch = await bcrypt.compare(
      password,
      candidate.password as string
    );
    if (!passwordsMatch) {
      throw ValidationError.InvalidUserField(genericCredError);
    }

    // Check user is activated
    if (!candidate.activated) {
      throw ApiError.AccountLocked();
    }

    // Generate tokens
    const user = new UserDTO(candidate);
    const tokens = await TokenService.generateTokens(user);
    await TokenService.saveToken(candidate._id, tokens.refreshToken);

    // Update last login field
    candidate.lastLogin = new Date();
    await candidate.save();

    return {
      ...tokens,
      user,
    };
  }

  static async logout(refreshToken: string) {
    const token = await TokenService.removeToken(refreshToken);
    return token;
  }
}

export default UserService;
