import * as yup from "yup";

export type TLoginInputs = {
  email: string;
  password: string;
};

export type TRegisterInputs = TLoginInputs & {
  name: string;
};

class CredentialsValidator {
  static #name = yup
    .string()
    .required("Name is required.")
    .min(3, "Name must have 3 or more letters.")
    .max(30, "Name must be less than 30 letters.");

  static #email = yup
    .string()
    .required("Email is required.")
    .email("Email has incorrect syntax.");

  static #password = yup
    .string()
    .required("Password is required.")
    .min(8, "Password must have 8 or more characters.")
    .max(30, "Password can't be more than 30 characters.")
    .matches(/[a-z]/, "Password must contain at least 1 lowercase letter.")
    .matches(/[A-Z]/, "Password must contain at least 1 uppercase letter.")
    .matches(/\d/, "Password must contain at least 1 number.")
    .matches(
      /[^A-Za-z0-9]/,
      "Password must contain at least 1 special character."
    );

  static validateEmail(email: string) {
    this.#email.validateSync(email);
  }

  static validateLogin(data: TLoginInputs) {
    const login = yup.object({
      password: this.#password,
      email: this.#email,
    });

    login.validateSync(data);
  }

  static validateRegister(data: TRegisterInputs) {
    this.#name.validateSync(data.name);
    this.validateLogin(data);
  }
}

export default CredentialsValidator;
