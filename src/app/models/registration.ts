export interface UserRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  password?: string;
  confirmPassword?: string;
  userType: 'user' | 'admin';
}

export interface OtpVerificationRequest {
  mobileNo: string;
  otp: string;
}

export interface OtpVerificationResponse {
  success: boolean;
  message: string;
  token?: string;
  otp?: string; // For development purposes only
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
  userId?: string;
}

export interface PasswordSetupRequest {
  mobileNo: string;
  password: string;
  confirmPassword: string;
}
