import { Component } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../auth-service/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  passwordVisible: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  login() {
    if (this.username && this.password) {
      this.authService.login({ username: this.username, password: this.password }).subscribe({
        next: (res) => {
          this.router.navigate(['/products']);
        },
        error: (err) => {
          if (err.status === 403 || err.status === 401) {
            this.error = "Credențiale incorecte.";
          } else {
            this.error = "Eroare la autentificare.";
          }
        }
      });
    } else {
      this.error = "Completează toate câmpurile.";
    }
  }

  redirectToRegister() {
    this.router.navigate(['/register']);
  }
}
