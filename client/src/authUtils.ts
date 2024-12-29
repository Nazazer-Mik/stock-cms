const fullNameRegExp = /^[A-Za-z]{2,}\s[A-Za-z]{2,}$/;
const emailRegExp =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const passwordNumberRegExp = /(?=.*[0-9])/;
const passwordSpecialCharacterRegExp = /(?=.*[!@#$%^&*])/;
const passwordLowercaseRegExp = /(?=.*[a-z])/;
const passwordUppercaseRegExp = /(?=.*[A-Z])/;
const passwordLengthRegExp = /^[a-zA-Z0-9!@#$%^&*]{8,32}$/;

export function checkFullName(name: string) {
  if (!name) {
    throw new Error("Please fill the Full name field.");
  } else if (!name.match(fullNameRegExp)) {
    throw new Error("Please check the format of Full name.");
  }
}

export function checkEmail(email: string) {
  if (!email) {
    throw new Error("Please fill the Email field.");
  } else if (!email.match(emailRegExp)) {
    throw new Error("Please check the syntax of email address.");
  }
}

export function checkPassword(password: string) {
  if (!password) {
    throw new Error("Please fill the Password field.");
  } else if (!password.match(passwordNumberRegExp)) {
    throw new Error("Password must contain at least 1 number.");
  } else if (!password.match(passwordSpecialCharacterRegExp)) {
    throw new Error("Password must contain at least 1 special character.");
  } else if (!password.match(passwordLowercaseRegExp)) {
    throw new Error("Password must contain at least 1 lowercase letter.");
  } else if (!password.match(passwordUppercaseRegExp)) {
    throw new Error("Password must contain at least 1 uppercase letter.");
  } else if (!password.match(passwordLengthRegExp)) {
    throw new Error("Password must be at least 8 characters long.");
  }
}
