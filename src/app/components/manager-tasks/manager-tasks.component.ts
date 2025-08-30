import { Component } from '@angular/core';
import { TaskRHService } from '../../services/task-rh.service';
import { TaskRH } from '../../models/taskRH';

@Component({
  selector: 'app-manager-tasks',
  templateUrl: './manager-tasks.component.html',
  styleUrl: './manager-tasks.component.css'
})
export class ManagerTasksComponent {

    tasks: TaskRH[] = [];
    loading = false;
    error: string | null = null;
  
    constructor(private taskService: TaskRHService) { }
  
    ngOnInit(): void {
      this.loadTasks();
    }
  
    loadTasks() {
      this.loading = true;
      this.taskService.getTasks().subscribe({
        next: (tasks) => {
          this.tasks = tasks;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Erreur lors du chargement des tâches';
          this.loading = false;
        }
      });
    }
  
    updateStatus(task: TaskRH, status: 'EN_COURS' | 'TERMINE') {
      task.status = status;
      this.taskService.updateTask(task).subscribe({
        next: updated => {
          console.log('Tâche mise à jour', updated);
        },
        error: err => console.error('Erreur mise à jour', err)
      });
    }
  
    deleteTask(task: TaskRH) {
      if (!confirm('Supprimer cette tâche ?')) return;
      this.taskService.deleteTask(task.id).subscribe({
        next: () => this.tasks = this.tasks.filter(t => t.id !== task.id),
        error: err => console.error('Erreur suppression', err)
      });
    }
}
