import * as crypto from "crypto";

export function encodePassword(password: string, salt: string): string {
  return crypto
    .createHash("sha512")
    .update(password + salt)
    .digest("hex");
}
