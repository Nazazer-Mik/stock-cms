import { create } from "zustand";
import { devtools } from "zustand/middleware";
import $api from "../http/axios-client";
import { IUser } from "../models/IUser";

interface IAuthStoreState {
  user: IUser | null;
  isAuth: boolean;
}

interface IAuthStoreAction {
  checkAuth: () => Promise<boolean>;
  logout: () => Promise<boolean>;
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
    logout: async () => {
      await $api.get("authentication/logout");

      localStorage.removeItem("accessToken");
      set(() => ({ user: null, isAuth: false }));
    },
  }))
);

export default useAuthStore;
