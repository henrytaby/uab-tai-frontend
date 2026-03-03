import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Top Navigation Bar -->
      <header class="bg-indigo-600 shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            
            <!-- Izquierda: Logo Virtual -->
            <div class="flex items-center">
              <div class="flex-shrink-0 flex items-center gap-2">
                <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xl">
                  U
                </div>
                <span class="text-white font-semibold text-lg tracking-tight">Enterprise App</span>
              </div>
            </div>

            <!-- Derecha: Perfil (Signals) y Logout -->
            <div class="flex items-center gap-4">
              <!-- Reacciona instantáneamente a la lectura en memoria -->
              @if (authService.currentUser()) {
                <div class="hidden sm:block text-indigo-100 text-sm">
                  Bienvenido, <span class="font-bold text-white">{{ authService.currentUser()?.username }}</span>
                </div>
              }
              
              <button (click)="authService.logout()"
                      class="text-indigo-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-indigo-500">
                Cerrar Sesión
              </button>
            </div>
            
          </div>
        </div>
      </header>

      <!-- El contenido "Hijo" (ej: Las Tareas) se inyecta aquí -->
      <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <router-outlet></router-outlet>
      </main>
      
    </div>
  `
})
export class DashboardComponent {
  public authService = inject(AuthService);
}
