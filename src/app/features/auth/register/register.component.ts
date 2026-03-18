import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterModule } from '@angular/router';
import { AlertService } from '../../../services/alert.service';
import { SessionService } from '../../../services/session.service';
import { RegistrationService } from '../../../services/registration.service';
import { OtpService } from '../../../services/otp.service';
import { AuthService } from '../../../services/auth.service';
import { UserRegistrationRequest, PasswordSetupRequest } from '../../../models/registration';
import { LoginPayload } from '../../../models/auth';
import { AppRoutes } from '../../../enums/app-routes';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatStepperModule,
    MatProgressBarModule,
    RouterModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  router = inject(Router);
  sessionService = inject(SessionService);
  registrationService = inject(RegistrationService);
  otpService = inject(OtpService);
  authService = inject(AuthService);
  alert = inject(AlertService);
  fb = inject(FormBuilder);

  // Signals
  currentStep = signal(0);
  hidePassword = signal(true);
  hideConfirmPassword = signal(true);
  isLoading = signal(false);
  otpSent = signal(false);
  resendTimer = signal(0);
  otpVerified = signal(false);

  // Forms
  userDetailsForm = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    mobileNo: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
  });

  otpForm = this.fb.group({
    otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
  });

  passwordForm = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  userType: 'user' | 'admin' = 'user';
  mobileNo: string = '';

  clickEvent(event: MouseEvent) {
    this.hidePassword.set(!this.hidePassword());
    event.stopPropagation();
  }

  clickEventConfirm(event: MouseEvent) {
    this.hideConfirmPassword.set(!this.hideConfirmPassword());
    event.stopPropagation();
  }

  passwordMatchValidator(group: any) {
    const password = group.value.password;
    const confirmPassword = group.value.confirmPassword;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  async onUserDetailsSubmit() {
    if (this.userDetailsForm.valid) {
      this.isLoading.set(true);
      try {
        const { mobileNo, firstName, lastName, email } = this.userDetailsForm.value;
        this.mobileNo = mobileNo!;

        // Check if user already exists
        const checkRes = await this.registrationService.checkUserExists(email!, mobileNo!);
        if (checkRes.exists) {
          Swal.fire({
            icon: 'error',
            title: 'User Already Exists',
            text: 'This email or mobile number is already registered.',
          });
          return;
        }

        // Send OTP
        await this.otpService.sendOtp(mobileNo!);
        this.otpSent.set(true);
        this.currentStep.set(1);
        this.startResendTimer();

        Swal.fire({
          icon: 'success',
          title: 'OTP Sent',
          text: `OTP has been sent to ${mobileNo}`,
        });
      } catch (err: any) {
        console.error('Error sending OTP:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to send OTP. Please try again.',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async onOtpSubmit() {
    if (this.otpForm.valid) {
      this.isLoading.set(true);
      try {
        const { otp } = this.otpForm.value;
        const res = await this.otpService.verifyOtp({
          mobileNo: this.mobileNo,
          otp: otp!
        });

        if (res.success) {
          this.otpVerified.set(true);
          this.currentStep.set(2);
          Swal.fire({
            icon: 'success',
            title: 'OTP Verified',
            text: 'Please set your password',
          });
        }
      } catch (err: any) {
        console.error('Error verifying OTP:', err);
        Swal.fire({
          icon: 'error',
          title: 'Invalid OTP',
          text: 'The OTP you entered is incorrect.',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async onResendOtp() {
    this.isLoading.set(true);
    try {
      await this.otpService.resendOtp(this.mobileNo);
      this.startResendTimer();
      Swal.fire({
        icon: 'success',
        title: 'OTP Resent',
        text: 'OTP has been resent to your mobile number',
      });
    } catch (err: any) {
      console.error('Error resending OTP:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to resend OTP. Please try again.',
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  async onPasswordSetup() {
    if (this.passwordForm.valid) {
      this.isLoading.set(true);
      try {
        const { password, confirmPassword } = this.passwordForm.value;

        // Setup password
        const setupRes = await this.registrationService.setupPassword({
          mobileNo: this.mobileNo,
          password: password!,
          confirmPassword: confirmPassword!
        });

        // Now register the user
        const { firstName, lastName, email, mobileNo } = this.userDetailsForm.value;
        const registrationPayload: UserRegistrationRequest = {
          firstName: firstName!,
          lastName: lastName!,
          email: email!,
          mobileNo: mobileNo!,
          password: password!,
          confirmPassword: confirmPassword!,
          userType: this.userType
        };

        const regRes = await this.registrationService.registerUser(registrationPayload);

        if (regRes.success) {
          // Auto login the user
          const loginPayload: LoginPayload = {
            username: email!,
            password: password!,
            timeZone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
            isForceLogout: false
          };

          try {
            await this.authService.login(loginPayload);
            Swal.fire({
              icon: 'success',
              title: 'Registration Successful',
              text: 'Your account has been created successfully!',
            });
            void this.router.navigate([AppRoutes.Dashboard]);
          } catch (loginErr) {
            Swal.fire({
              icon: 'success',
              title: 'Registration Successful',
              text: 'Your account has been created. Please login.',
            });
            void this.router.navigate(['/login']);
          }
        }
      } catch (err: any) {
        console.error('Error setting password:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to complete registration. Please try again.',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  private startResendTimer() {
    this.resendTimer.set(60);
    const interval = setInterval(() => {
      const current = this.resendTimer();
      if (current <= 1) {
        clearInterval(interval);
        this.resendTimer.set(0);
      } else {
        this.resendTimer.set(current - 1);
      }
    }, 1000);
  }

  goToLogin() {
    void this.router.navigate(['/login']);
  }
}
