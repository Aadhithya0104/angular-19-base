import { inject, Injectable } from '@angular/core';
import { DataService } from './data.service';
import { UserRegistrationRequest, RegistrationResponse, PasswordSetupRequest } from '../models/registration';
import { CryptoService } from './crypto.service';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  dataService = inject(DataService);
  cryptoService = inject(CryptoService);

  constructor() { }

  // Register new user with basic details
  registerUser(request: UserRegistrationRequest) {
    return this.dataService.post<RegistrationResponse>('/auth/register', request);
  }

  // Set password for new user
  setupPassword(request: PasswordSetupRequest) {
    const encryptedPassword = this.cryptoService.encryptEncode(request.password);
    const encryptedConfirmPassword = this.cryptoService.encryptEncode(request.confirmPassword);
    
    return this.dataService.post<RegistrationResponse>('/auth/setup-password', {
      mobileNo: request.mobileNo,
      password: encryptedPassword,
      confirmPassword: encryptedConfirmPassword
    });
  }

  // Check if user already exists
  checkUserExists(email: string, mobileNo: string) {
    return this.dataService.get<{ exists: boolean }>(`/auth/check-user?email=${email}&mobileNo=${mobileNo}`);
  }

  // Admin registration
  registerAdmin(request: UserRegistrationRequest) {
    return this.dataService.post<RegistrationResponse>('/auth/register-admin', request);
  }
}
