import { AxiosResponse } from "axios";
import $api from "../http/axios-client";
import { AuthResponse } from "../models/response/AuthResponse";

export default class AuthService {
  static async login(
    email: string,
    password: string
  ): Promise<AxiosResponse<AuthResponse>> {
    return $api.post("/authentication/login", {
      email,
      password,
    });
  }

  static async register(
    email: string,
    password: string
  ): Promise<AxiosResponse<AuthResponse>> {
    return $api.post("/authentication/register", {
      email,
      password,
    });
  }

  static async logout(): Promise<void> {
    return $api.post("/authentication/logout");
  }
}
