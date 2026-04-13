import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-forgetpassword',
  imports: [CommonModule, FormsModule],
  templateUrl: './forgetpassword.html',
  styleUrl: './forgetpassword.scss',
})
export class Forgetpassword {
  email: string = '';
  resetLinkSent: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  resetPassword() {
    if (this.email) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.resetPassword(this.email).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.resetLinkSent = true;
          console.log('Password reset email sent:', response);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Failed to send reset email. Please try again.';
          console.error('Reset password error:', error);
        },
      });
    }
  }

  resetForm() {
    this.email = '';
    this.resetLinkSent = false;
    this.errorMessage = '';
  }

  navigateToLogin() {
    this.router.navigate(['']);
  }
}
