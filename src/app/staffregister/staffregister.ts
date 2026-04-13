import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-staffregister',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './staffregister.html',
  styleUrl: './staffregister.scss',
})
export class Staffregister {
  // Form fields
  username: string = '';
  email: string = '';
  password: string = '';
  agreeToTerms: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  register() {
    this.authService.register(this.username, this.email, this.password).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        console.log('SUCCESS RESPONSE:', response);
        if (response && response.statusCode === 201) {
          Swal.fire({
            title: 'Success',
            text: response.message || 'Registration successful',
            icon: 'success'
          }).then(() => {
            this.router.navigate(['']);
          });

        } else {

          Swal.fire({
            title: 'Error',
            text: response?.message || 'Something went wrong',
            icon: 'error'
          });

        }
      },

      error: (error) => {
        this.isLoading = false;

        console.error('FULL ERROR:', error);

        let errorMessage = 'Something went wrong';

        // ✅ Safe error handling (avoid undefined issues)
        if (error?.error?.message) {
          errorMessage = error.error.message;
        } else if (error?.status === 0) {
          errorMessage = 'Server not reachable (Check Gateway / CORS)';
        } else if (error?.status === 400) {
          errorMessage = 'Invalid request data';
        } else if (error?.status === 409) {
          errorMessage = 'Email already exists';
        }

        Swal.fire({
          title: 'Error',
          text: errorMessage,
          icon: 'error'
        });
      }
    });
  }

  private isFormValid(): boolean {
    return !!(this.username && this.email && this.password && this.agreeToTerms);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  navigateToLogin() {
    this.router.navigate(['']);
  }
}
