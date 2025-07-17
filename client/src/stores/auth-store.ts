import { create } from "zustand";
import { devtools } from "zustand/middleware";
import $api from "../http/axios-client";
import { IUser } from "../models/IUser";
import axios from "axios";
import { TLoginInputs } from "../services/cred-val-service";

interface IAuthStoreState {
  user: IUser | null;
  isAuth: boolean;
}

interface IAuthStoreAction {
  checkAuth: () => Promise<boolean>;
  login: (data: TLoginInputs) => void;
  logout: () => Promise<boolean>;
}

interface ILoginData {
  user: IUser;
  accessToken: string;
  refreshToken: string;
}

const useAuthStore = create<IAuthStoreState & IAuthStoreAction>()(
  devtools((set, get) => ({
    user: null,
    isAuth: false,
    checkAuth: async () => {
      try {
        throw new Error("Not real auth error."); //     !!!!!!!!!!!!!!
        const response = await $api.get("authentication/refresh");

        set(() => ({
          user: response.data.userData,
          isAuth: true,
        }));
        localStorage.setItem("accessToken", response.data.accessToken);

        return true;
      } catch (e) {
        console.log(e);
        get().logout();
        return false;
      }
    },
    login: async (data: TLoginInputs) => {
      const res = (
        await axios.post(
          (import.meta.env.VITE_ENDPOINT_ADDRESS as string) +
            "authentication/login",
          {
            ...data,
          }
        )
      ).data as ILoginData;

      set((state) => ({
        user: res.user,
        isAuth: true,
      }));
      localStorage.setItem("accessToken", res.accessToken);
    },
    logout: async () => {
      await $api.get("authentication/logout");

      localStorage.removeItem("accessToken");
      set(() => ({ user: null, isAuth: false }));
    },
  }))
);

export default useAuthStore;
