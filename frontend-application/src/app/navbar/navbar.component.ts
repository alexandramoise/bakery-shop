import {Component, EventEmitter, inject, Output, signal} from '@angular/core';
import {AuthService} from '../auth-service/auth.service';
import {Router, RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  authService = inject(AuthService);
  router = inject(Router);

  role: string | null = null;
  userId : number | null = null;
  token: string | null = null;

  @Output() roleChanged = new EventEmitter<string | null>();
  @Output() userIdChanged = new EventEmitter<number | null>();

  ngOnInit(): void {
    this.token = localStorage.getItem("token");
    if (this.token != null) {
      this.authService.loadRole(this.token).subscribe(res => {
        this.role = res;
        this.roleChanged.emit(this.role);
      });

      this.authService.loadUserId(this.token).subscribe(res => {
        this.userId = Number(res);
        this.userIdChanged.emit(this.userId);
      });

    } else {
      this.logout();
    }
  }

  logout(): void {
    localStorage.clear();
    sessionStorage.clear();

    this.authService.setRole(null);
    this.role = null;
    this.roleChanged.emit(this.role);

    this.userId = null;
    this.userIdChanged.emit(this.userId);

    this.router.navigate(['/products']);
  }

  redirectToLogin() {
    this.router.navigate(['/login']);
  }
}

