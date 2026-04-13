import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  login() {
    if (this.email && this.password) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.login(this.email, this.password).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Login successful:', response);
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isLoading = false;
          if (error.status === 0) {
            this.errorMessage = 'Unable to connect to server. Please check your internet connection and try again.';
          } else if (error.status === 401) {
            this.errorMessage = 'Invalid email or password. Please check your credentials and try again.';
          } else if (error.status === 403) {
            this.errorMessage = 'Your account has been suspended. Please contact support.';
          } else if (error.status === 400) {
            this.errorMessage = 'Invalid login information. Please try again.';
          } else {
            this.errorMessage = error.error?.message || 'Login failed. Please try again later.';
          }
          console.error('Login error:', error);
        },
      });
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  navigateToForgetPassword() {
    this.router.navigate(['/forget-password']);
  }
}
