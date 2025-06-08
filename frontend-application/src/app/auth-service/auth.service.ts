// src/app/services/auth.service.ts
import {computed, inject, Injectable, signal} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {catchError, Observable, of, tap} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseUrl = 'http://localhost:8080/api/auth';

  role = signal<string | null>(null);
  userId = signal<number | null>(null);

  http = inject(HttpClient);

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap(response => {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
      })
    );
  }

  register(data: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data, { responseType: 'text' });
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  loadRole(token: string): Observable<string | null> {
    const headers = new HttpHeaders({
      Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
    });

    return this.http.get(`${this.baseUrl}/get-role`, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(res => this.role.set((res as string))),
      catchError(() => {
        this.role.set(null);
        return of(null);
      })
    );
  }

  loadUserId(token: string): Observable<string | null> {
    const headers = new HttpHeaders({
      Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
    });

    return this.http.get(`${this.baseUrl}/user-id`, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(res => this.userId.set(Number(res))),
      catchError(() => {
        this.userId.set(null);
        return of(null);
      })
    );
  }

  setRole(role: string | null): void {
    this.role.set(role);
  }

  readonly isAdmin = computed(() => this.role() === 'admin');
  readonly isUser = computed(() => this.role() === 'user');
}
