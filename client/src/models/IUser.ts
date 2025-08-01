export interface IUser {
  name: string;
  email: string;
  joined: string;
}

export interface ITableUser extends IUser {
  activated: boolean;
  lastLogin: string;
}
