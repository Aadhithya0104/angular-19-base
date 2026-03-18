import { Response } from "./api-response"

export interface LoginPayload {
  username: string,
  password: string,
  timeZone: string,
  isForceLogout: boolean
}

export interface TokenReponse {
  success: boolean;
  message: string;
  accessToken: string;
  user?: {
    userId: number;
    email: string;
    fullName: string;
    mobileNo: string;
    userType: string;
  };
}

export interface LogoutPayload {
  userId: number;
}

export interface ForgotPasswordPayload {
  username: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}
