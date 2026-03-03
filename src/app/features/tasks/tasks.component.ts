import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html'
})
export class TasksComponent implements OnInit {
  // Inyecta el servicio reactivo
  public taskService = inject(TaskService);
  
  // Binding bidireccional simple para el input superior
  public newTaskTitle: string = '';

  ngOnInit() {
    // Obliga al servicio a tragar datos del servidor la primera vez que se monta esta página
    this.taskService.loadTasks();
  }

  onAddTask() {
    if (this.newTaskTitle.trim()) {
      this.taskService.addTask({ title: this.newTaskTitle });
      this.newTaskTitle = ''; // limpiar Input
    }
  }

  onToggle(task: Task) {
    this.taskService.toggleTaskCompleted(task);
  }

  onDelete(id: number) {
    if(confirm('¿Estás seguro de eliminar esta tupla?')) {
      this.taskService.deleteTask(id);
    }
  }
}
