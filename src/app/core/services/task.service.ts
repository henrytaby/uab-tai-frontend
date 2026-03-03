import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Task, TaskCreate, TaskUpdate } from '../../models/task.interface';

// Signals: El estado mental de las tareas en un momento dado
export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tasks`;

  // 1. SIGNAL PRIVADO CON EL ESTADO GIGANTE GESTIONADO (Flux Pattern Ligero)
  private state = signal<TaskState>({
    tasks: [],
    loading: false,
    error: null
  });

  // 2. EXPOSICIÓN GLOBAL PROTEGIDA A COMPONENTES (Solo pueden leer, no destruir la memoria)
  public tasks = computed(() => this.state().tasks);
  public isLoading = computed(() => this.state().loading);
  public error = computed(() => this.state().error);

  // 3. MÉTODOS MUTADORES: Operan con el Backend y rellenan el Signal local

  loadTasks() {
    this.updateState({ loading: true, error: null });
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: (data) => this.updateState({ tasks: data, loading: false }),
      error: (err) => this.updateState({ error: 'Fallo cargando tareas de la API.', loading: false })
    });
  }

  addTask(taskIn: TaskCreate) {
    this.http.post<Task>(this.apiUrl, taskIn).subscribe({
      next: (newTask) => {
        // Redibujamos la grilla añadiendo la tarea recién nacida
        const currentTasks = this.tasks();
        this.updateState({ tasks: [newTask, ...currentTasks] });
      }
    });
  }

  toggleTaskCompleted(task: Task) {
    // Parcheo Parcial de la base de datos!
    const toggle: TaskUpdate = { completed: !task.completed };
    
    // Optimizacion Optica (Cambiamos el frontend antes de que el servidor responda para que se vea rápido)
    const currentTasks = this.tasks().map(t => t.id === task.id ? { ...t, completed: !task.completed } : t);
    this.updateState({ tasks: currentTasks });

    this.http.patch<Task>(`${this.apiUrl}/${task.id}`, toggle).subscribe({
      error: () => this.loadTasks() // Si el server rechaza el optimismo, re-lee la URL
    });
  }

  deleteTask(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        const remaining = this.tasks().filter(t => t.id !== id);
        this.updateState({ tasks: remaining });
      }
    });
  }

  // --- Helpers ---
  private updateState(partialState: Partial<TaskState>) {
    this.state.update(current => ({ ...current, ...partialState }));
  }
}
