import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../auth-service/auth.service';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  error = '';
  success = '';
  passwordVisible = false;
  confirmPasswordVisible = false;

  constructor(private authService: AuthService, private router: Router) {}

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  register() {
    if (!this.username || !this.password || !this.confirmPassword || this.password !== this.confirmPassword) {
      return;
    }

    this.authService.register({ username: this.username, password: this.password }).subscribe({
      next: (res) => {
        this.success = res;
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: () => {
        this.error = 'A apărut o eroare la înregistrare.';
      }
    });
  }
}
