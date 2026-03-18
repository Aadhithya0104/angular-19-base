import { inject, Injectable } from '@angular/core';
import { DataService } from './data.service';
import { OtpVerificationRequest, OtpVerificationResponse } from '../models/registration';

@Injectable({
  providedIn: 'root'
})
export class OtpService {
  dataService = inject(DataService);
  private generatedOtps: Map<string, string> = new Map();

  constructor() { }

  // Send OTP to mobile number
  sendOtp(mobileNo: string) {
    return new Promise<OtpVerificationResponse>((resolve, reject) => {
      try {
        // Generate a 6-digit OTP
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        
        // Store OTP for verification
        this.generatedOtps.set(mobileNo, otp);
        
        // Log to console for development
        console.log(`%c=== OTP Generated ===`, 'color: green; font-size: 14px; font-weight: bold;');
        console.log(`%cMobile: ${mobileNo}`, 'color: blue; font-size: 12px;');
        console.log(`%cOTP Code: ${otp}`, 'color: red; font-size: 14px; font-weight: bold;');
        console.log(`%c====================`, 'color: green; font-size: 14px; font-weight: bold;');
        
        // Show in alert for better visibility
        alert(`OTP for development: ${otp}`);
        
        resolve({
          success: true,
          message: `OTP sent to ${mobileNo}`,
          otp: otp // Include in response for development
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  // Verify OTP
  verifyOtp(request: OtpVerificationRequest) {
    return new Promise<OtpVerificationResponse>((resolve, reject) => {
      try {
        const storedOtp = this.generatedOtps.get(request.mobileNo);
        
        if (storedOtp === request.otp) {
          // OTP matches, clear it
          this.generatedOtps.delete(request.mobileNo);
          resolve({
            success: true,
            message: 'OTP verified successfully'
          });
        } else {
          reject({
            success: false,
            message: 'Invalid OTP'
          });
        }
      } catch (error) {
        reject(error);
      }
    });
  }

  // Resend OTP
  resendOtp(mobileNo: string) {
    return this.sendOtp(mobileNo);
  }
}
