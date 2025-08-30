import { Component, OnInit } from '@angular/core';
import { TaskRHService } from '../../services/task-rh.service';
import { TaskRH } from '../../models/taskRH';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  tasks: TaskRH[] = [];
  loading = false;
  error: string | null = null;
  success: string | null = null;

  constructor(private taskService: TaskRHService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: tasks => {
        this.tasks = tasks.map(t => ({
          ...t,
          departement: t.departement || { id: t.departementId || 0, name: 'Non défini' }
        }));
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'Erreur lors du chargement des tâches';
        this.loading = false;
      }
    });
  }

  updateStatus(task: TaskRH) {
    const now = new Date();
    if (new Date(task.dateLimite) < now) {
      this.error = "Impossible de mettre à jour : la date limite est dépassée.";
      return;
    }

    const updatedTask: TaskRH = {
      ...task,
      title: task.title,
      description: task.description,
      dateLimite: task.dateLimite,
      employeeId: task.employeeId,
      departementId: task.departementId,
      departement: task.departement
    };

    this.taskService.updateTask(updatedTask).subscribe({
      next: () => {
        this.success = '✅ Tâche mise à jour avec succès';
        setTimeout(() => this.success = null, 3000); // disparaît après 3s
      },
      error: err => {
        console.error('Erreur mise à jour', err);
        this.error = 'Erreur lors de la mise à jour de la tâche';
      }
    });
  }

  isExpired(task: TaskRH): boolean {
    return new Date(task.dateLimite) < new Date();
  }
}
