import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { Router, RouterModule } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AlertService } from '../../../services/alert.service';
import { SessionService } from '../../../services/session.service';
import { DataService } from '../../../services/data.service';
import Swal from 'sweetalert2';
import { MatDialog } from '@angular/material/dialog';
import {UserService} from '../../../services/user.service';
import {AuthService} from '../../../services/auth.service';
import {LoginPayload} from '../../../models/auth';
import {AppRoutes} from '../../../enums/app-routes';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTabsModule,
    RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  router = inject(Router);
  sessionService = inject(SessionService);
  authService = inject(AuthService)
  alert = inject(AlertService);
  fb = inject(FormBuilder);
  hide = signal(true);
  hideAdmin = signal(true);
  dialog = inject(MatDialog);
  selectedTab = signal(0);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  adminLoginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  show: boolean = true;

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  clickEventAdmin(event: MouseEvent) {
    this.hideAdmin.set(!this.hideAdmin());
    event.stopPropagation();
  }

  async onForgotPassword() {
    // const dialog = await openForgotPasswordDialog(this.dialog);
  }

  async onLogin() {
    if (this.loginForm.valid) {
    const { username, password } = this.loginForm.value;
    const payload: LoginPayload = {
      timeZone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
      username: username!,
      password: password!,
      isForceLogout: false
    }
      try {
        const res = await this.authService.login(payload);
        if (res.success) {
          void this.router.navigate([AppRoutes.Dashboard]);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: res.message || 'Invalid credentials. Please try again.',
          });
        }
      } catch (err: any) {
        Swal.fire({
          icon: 'error',
          title: 'Login Error',
          text: err?.error?.message || 'An error occurred during login. Please try again.',
        });
        console.error('Login error:', err);
      }
    }
  }

  async onAdminLogin() {
    if (this.adminLoginForm.valid) {
      const { username, password } = this.adminLoginForm.value;
      const payload: LoginPayload = {
        timeZone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
        username: username!,
        password: password!,
        isForceLogout: false
      }
      try {
        const res = await this.authService.adminLogin(payload);
        if (res.success && res.user?.userType === 'admin') {
          void this.router.navigate(['/admin/dashboard']);
        } else if (res.success && res.user?.userType !== 'admin') {
          Swal.fire({
            icon: 'error',
            title: 'Access Denied',
            text: 'Only administrators can access this portal.',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: res.message || 'Invalid credentials. Please try again.',
          });
        }
      } catch (err: any) {
        Swal.fire({
          icon: 'error',
          title: 'Login Error',
          text: err?.error?.message || 'An error occurred during login. Please try again.',
        });
        console.error('Admin login error:', err);
      }
    }
  }

  async forceLogin() {
    const { username, password } = this.loginForm.value;
    const payload: LoginPayload = {
      timeZone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
      username: username!,
      password: password!,
      isForceLogout: true
    }
    const res = await this.authService.login(payload);
    void this.router.navigate([AppRoutes.Dashboard]);
  }

  async forceAdminLogin() {
    const { username, password } = this.adminLoginForm.value;
    const payload: LoginPayload = {
      timeZone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
      username: username!,
      password: password!,
      isForceLogout: true
    }
    const res = await this.authService.adminLogin(payload);
    void this.router.navigate(['/admin/dashboard']);
  }

  goToRegister() {
    void this.router.navigate(['/register']);
  }
}
