import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { User, LoginCredentials, TokenResponse } from '../../models/user.interface';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  // 1. EL CORAZÓN REACTIVO (Signals en lugar de BehaviorSubjects)
  private readonly currentUserSignal = signal<User | null>(null);
  private readonly loadingSignal = signal<boolean>(false);

  // 2. APIS PUBLICAS (Computed Signals, solo lectura para componentes)
  public readonly currentUser = computed(() => this.currentUserSignal());
  public readonly isLoading = computed(() => this.loadingSignal());
  
  // Computed derivado mágicamente: Si hay un usuario, está logueado
  public readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);

  constructor(
    private http: HttpClient,
    private router: Router
  ) { 
    // Al instanciar, verificamos la memoria del navegador
    this.hydrateFromStorage();
  }

  // --- MÉTODOS DE NEGOCIO ---

  login(credentials: LoginCredentials) {
    this.loadingSignal.set(true);
    // FastAPI (OAuth2PasswordRequestForm) requiere URL Encoded, no JSON.
    const body = new URLSearchParams();
    body.set('username', credentials.username);
    body.set('password', credentials.password);

    return this.http.post<TokenResponse>(`${this.apiUrl}/login`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }).pipe(
      tap({
        next: (response) => {
          // Guardamos en la bóveda
          localStorage.setItem('access_token', response.access_token);
          // Redibujamos instantáneamente la UI emitiendo el usuario en Signal
          this.currentUserSignal.set({
            id: response.id,
            username: response.username,
            email: response.email,
            is_active: response.is_active
          });
          this.loadingSignal.set(false);
          this.router.navigate(['/dashboard']);
        },
        error: () => this.loadingSignal.set(false)
      })
    );
  }

  logout() {
    localStorage.removeItem('access_token');
    this.currentUserSignal.set(null);
    this.router.navigate(['/login']);
  }

  // --- MÉTODOS INTERNOS ---

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  private hydrateFromStorage() {
    const token = this.getToken();
    if (token) {
      // Si el usuario recarga la página F5 y su token existe, preguntamos al BackEnd 
      // ¿quién soy? (/me) para re-construir la Signal.
      this.http.get<User>(`${this.apiUrl}/me`).subscribe({
        next: (user) => this.currentUserSignal.set(user),
        error: () => this.logout() // Si el token caducó, el backend explota e internamente cerramos sesión
      });
    }
  }
}
