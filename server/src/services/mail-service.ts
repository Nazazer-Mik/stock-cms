import { Auth, google } from "googleapis";
import * as nodemailer from "nodemailer";
import fs from "fs";

const SCOPES = ["https://www.googleapis.com/auth/gmail.send"];

class MailService {
  readonly #CREDENTIALS_PATH = "credentials.apps.googleusercontent.com.json";
  credentials: {
    client_id: string;
    client_secret: string;
    redirect_uris: string[];
  };
  googleClient: Auth.OAuth2Client;

  constructor() {
    this.credentials = JSON.parse(
      fs.readFileSync(this.#CREDENTIALS_PATH).toString()
    ).web;

    this.googleClient = new google.auth.OAuth2(
      this.credentials.client_id,
      this.credentials.client_secret,
      this.credentials.redirect_uris[0]
    );

    this.googleClient.setCredentials({
      refresh_token: process.env.REFRESH_TOKEN,
    });
  }

  async sendActivationMail(to: string, link: string) {
    const accessToken = this.googleClient.getAccessToken();

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAUTH2",
        user: process.env.GMAIL_ACCOUNT,
        clientId: this.credentials.client_id,
        clientSecret: this.credentials.client_secret,
        refreshToken: process.env.REFRESH_TOKEN,
        accessToken: accessToken,
      },
    } as nodemailer.TransportOptions);

    const mailOptions = {
      from: process.env.GMAIL_ACCOUNT,
      to,
      subject: "Welcome to Stock-ERP! Activation email",
      text: `Welcome to Stock-ERP! Please activate your account via following this link: ${link}`,
      html: `<div style="width: 100%; text-align: center; background-color: #a6abab; color: white;">
              <h1 style="background-color: #244169; padding: 25px; text-decoration: underline #c86900; font-family: Arial, sans-serif;">Welcome to Stock-ERP!</h1>
              <p style="text-align: left; margin-top: 50px; padding: 50px; font-family: Verdana, sans-serif; font-weight: semi-bold; font-size: 1.1rem;">
                You have successfully signed up as a new user on Stock-ERP platform!<br/><br/>
                To start using it, you just need to confirm your email address.<br/>
                <b>Please activate your account via following this link:
                <a href="${link}" style="text-decoration-color: #f8bd00; color: #0c203b;"> ${link} </a>
                </b>
                <br/><br/><br/>
                
                With regards, <br/>
                Stock-ERP Team
              </p>
            </div>`,
    };

    const res = await transport.sendMail(mailOptions);
  }
}

export default MailService;
