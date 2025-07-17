export default class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static AccountNotApproved() {
    return new ApiError(403, "Your account has not been approved yet.");
  }

  static AccountLocked() {
    return new ApiError(403, "Account with this email address is locked.");
  }

  static InvalidActivationLink() {
    return new ApiError(
      403,
      "Invalid activation link. Please contact IT Support."
    );
  }

  static UnauthorizedError() {
    return new ApiError(401, "User is unauthorized.");
  }
}
