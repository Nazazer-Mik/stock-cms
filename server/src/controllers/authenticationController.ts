import { NextFunction, Request, Response } from "express";

export default class AuthenticationController {
  static async refresh(req: Request, res: Response, next: NextFunction) {
    const { refreshToken } = req.cookies;

    console.log("REFRESH");
    //   if (!refreshToken) {
    //     throw ApiError.UnauthorizedError();
    //   }

    //   const payload = await TokenService.validateRefreshToken(refreshToken);
    //   const credentials = await CredentialsModel.getCredentialsByRefreshToken(
    //     refreshToken
    //   );

    //   if (!payload || !credentials) {
    //     throw ApiError.UnauthorizedError();
    //   }

    //   const userFromDb = (await UserModel.getByEmail(credentials.email))[0];
    //   const userDTO = new UserDTO(userFromDb);
    //   const tokens = await TokenService.generateTokens(userDTO.toSafe());
    //   await CredentialsModel.replaceRefreshToken(
    //     userDTO.email,
    //     tokens.refreshToken
    //   );

    //   res.cookie("refreshToken", tokens.refreshToken, {
    //     httpOnly: true,
    //     maxAge: 1000 * 3600 * 24 * 7,
    //   }); // 7 days

    //   res
    //     .status(200)
    //     .json({ userData: userDTO.toSafe(), accessToken: tokens.accessToken });
    // } catch (e) {
    //   console.log("Refresh Token Error: " + e);
    //   next(e);
    // }

    res.send("OK");
  }

  static async registration(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      console.log(data);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
