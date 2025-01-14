import nodemailer from "nodemailer";

class MailService {
    constructor() {
        this.transporter = nodemailer.createTransport(//)
    }

  static async sendActivationMail() {}
}

export default MailService;
