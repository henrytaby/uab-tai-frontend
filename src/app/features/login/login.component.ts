import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  // Inyección de dependencias moderna (Angular 14+)
  private fb = inject(FormBuilder);
  public authService = inject(AuthService); // Usado en el HTML para checar el isLoading Signal

  // Formulario Reactivo
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required]]
  });

  // Signal exclusivo para errores visuales
  errorMessage = signal<string | null>(null);

  onSubmit() {
    if (this.loginForm.valid) {
      this.errorMessage.set(null);
      const { username, password } = this.loginForm.value;
      
      this.authService.login({ username: username!, password: password! }).subscribe({
        error: (err) => {
          // Si el Backend lanza 400 o 401
          this.errorMessage.set(err.error?.detail || 'Error de conexión con el servidor ❌');
        }
      });
    } else {
      this.errorMessage.set('Por favor completa todos los campos correctamente.');
    }
  }
}
