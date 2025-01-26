import { google } from "googleapis";
import fs from "fs";

class MailService {
  readonly #CREDENTIALS_PATH = "credentials.apps.googleusercontent.com.json";
  credentials: { client_id: string; client_secret: string };
  auth: any;

  constructor() {
    this.credentials = JSON.parse(
      fs.readFileSync(this.#CREDENTIALS_PATH).toString()
    ).web;
    // this.credentials =
    //   fs.readFileSync(this.#CREDENTIALS_PATH).join()
    //
    console.log(this.credentials);
  }

  async sendActivationMail(to: string, link: string) {
    //
  }
}

export default MailService;
