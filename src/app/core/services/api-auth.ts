import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  direction?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  photo?: string;
  direction?: string;
  status: number;
  created_at: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiAuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private _user = signal<ApiUser | null>(null);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);

  readonly user = this._user.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isAuthenticated = computed(() => !!this.user() && !!this.getToken());

  private apiUrl = environment.apiUrl;

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    this._loading.set(true);
    const token = this.getToken();
    if (token) {
      this.getCurrentUser().subscribe({
        next: (user) => {
          this._user.set(user);
          this._loading.set(false);
        },
        error: () => {
          this.logout();
          this._loading.set(false);
        },
      });
    } else {
      this._loading.set(false);
    }
  }

  register(userData: RegisterRequest): Observable<ApiUser> {
    this._loading.set(true);
    this._error.set(null);

    return this.http.post<ApiUser>(`${this.apiUrl}/auth/register`, userData).pipe(
      tap(() => {
        this._loading.set(false);
      }),
      catchError((error) => {
        this._loading.set(false);
        const errorMessage = error.error?.detail || 'Error en el registro';
        this._error.set(errorMessage);
        throw error;
      })
    );
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    this._loading.set(true);
    this._error.set(null);

    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        this.setToken(response.access_token);
        this._loading.set(false);

        this.getCurrentUser().subscribe({
          next: (user) => {
            this._user.set(user);
            this.router.navigate(['/pets']);
          },
        });
      }),
      catchError((error) => {
        this._loading.set(false);
        const errorMessage = error.error?.detail || 'Error en el login';
        this._error.set(errorMessage);
        throw error;
      })
    );
  }

  getCurrentUser(): Observable<ApiUser> {
    const token = this.getToken();
    if (!token) {
      return of(null as any);
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get<ApiUser>(`${this.apiUrl}/auth/me`, { headers }).pipe(
      catchError((error) => {
        if (error.status === 401) {
          this.logout();
        }
        throw error;
      })
    );
  }

  logout(): void {
    this.removeToken();
    this._user.set(null);
    this._error.set(null);
    this.router.navigate(['/welcome']);
  }

  updateProfile(profileData: Partial<ApiUser>): Observable<ApiUser> {
    const token = this.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.put<ApiUser>(`${this.apiUrl}/users/profile`, profileData, { headers }).pipe(
      tap((updatedUser) => {
        this._user.set(updatedUser);
      }),
      catchError((error) => {
        const errorMessage = error.error?.detail || 'Error actualizando perfil';
        this._error.set(errorMessage);
        throw error;
      })
    );
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token');
    }
    return null;
  }

  private setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', token);
    }
  }

  private removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
    }
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders().set('Authorization', `Bearer ${token || ''}`);
  }

  clearError(): void {
    this._error.set(null);
  }
}
