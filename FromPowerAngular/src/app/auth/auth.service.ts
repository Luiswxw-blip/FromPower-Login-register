import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name?: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/auth';
  private readonly tokenStorageKey = 'auth_token';

  login(payload: LoginPayload): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/login`, payload);
  }

  register(payload: RegisterPayload): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/register`, payload);
  }

  getProfile(): Observable<unknown> {
    return this.http.get(`${this.baseUrl}/me`);
  }

  logout(): Observable<unknown> {
    this.clearToken();
    return this.http.post(`${this.baseUrl}/logout`, {});
  }

  setToken(token: string): void {
    try {
      localStorage.setItem(this.tokenStorageKey, token);
    } catch {
      // ignore storage errors (SSR / disabled storage)
    }
  }

  getToken(): string | null {
    try {
      return localStorage.getItem(this.tokenStorageKey);
    } catch {
      return null;
    }
  }

  clearToken(): void {
    try {
      localStorage.removeItem(this.tokenStorageKey);
    } catch {
      // ignore
    }
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}


