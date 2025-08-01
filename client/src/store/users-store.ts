import { create } from "zustand";
import { devtools } from "zustand/middleware";
import $api from "../http/axios-client";
import { DEFAULT_TABLE_OPTIONS, ITableOptions } from "../utils";
import { IEmail } from "../models/IEmail";
import { ITableUser } from "../models/IUser";

type usersStoreState = {
  users: ITableUser[];
  usersOptions: ITableOptions;
  emails: IEmail[];
  emailsOptions: ITableOptions;
};

type usersStoreAction = {
  fetchUserData: () => Promise<void>;
  fetchEmailData: () => Promise<void>;
  fetchData: () => Promise<void>;
  setUserPage: (page: number) => Promise<void>;
  setUserSearch: (search: string) => Promise<void>;
  setEmailPage: (page: number) => Promise<void>;
  setEmailSearch: (search: string) => Promise<void>;
};

export const useUsersStore = create<usersStoreState & usersStoreAction>()(
  devtools((set, get) => ({
    users: [],
    usersOptions: { ...DEFAULT_TABLE_OPTIONS },
    emails: [],
    emailsOptions: { ...DEFAULT_TABLE_OPTIONS },

    setUserPage: (page) => {
      set({ usersOptions: { ...get().usersOptions, pageNumber: page } });
    },
    setUserSearch: (search) => {
      set({ usersOptions: { ...get().usersOptions, search } });
    },

    setEmailPage: (page) => {
      set({ emailsOptions: { ...get().emailsOptions, pageNumber: page } });
    },
    setEmailSearch: (search) => {
      set({ emailsOptions: { ...get().emailsOptions, search } });
    },

    fetchUserData: async () => {
      const usersDataRes = (
        await $api.get("users", {
          params: {
            search: get().usersOptions.search,
            page: get().usersOptions.pageNumber,
          },
        })
      ).data;

      set({
        users: usersDataRes.users,
        usersOptions: {
          ...get().usersOptions,
          pagesTotal: usersDataRes.options.pagesTotal,
        },
      });
    },

    fetchEmailData: async () => {
      const emailsDataRes = (
        await $api.get("users/whitelist", {
          params: {
            search: get().emailsOptions.search,
            page: get().emailsOptions.pageNumber,
          },
        })
      ).data;

      set({
        emails: emailsDataRes.emails,
        emailsOptions: {
          ...get().emailsOptions,
          pagesTotal: emailsDataRes.options.pagesTotal,
        },
      });
    },

    fetchData: async () => {
      try {
        await get().fetchUserData();
        await get().fetchEmailData();
      } catch (e) {
        console.log(e);
      }
    },
  }))
);
