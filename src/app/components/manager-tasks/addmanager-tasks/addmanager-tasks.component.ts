import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskRHService } from '../../../services/task-rh.service';
import { TaskRH } from '../../../models/taskRH';
import { User } from '../../../models/user';
import { ManagerService } from '../../../services/manager.service';

@Component({
  selector: 'app-addmanager-tasks',
  templateUrl: './addmanager-tasks.component.html',
  styleUrls: ['./addmanager-tasks.component.css']
})
export class AddmanagerTasksComponent implements OnInit {

  task: TaskRH = new TaskRH();
  employees: User[] = [];
  isEditMode = false;
  error: string | null = null;

  constructor(
    private taskService: TaskRHService,
    private managerService: ManagerService,  // <-- injecté ici
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Charger uniquement les employés de son département
    this.managerService.getEmployeesByManager().subscribe({
      next: emps => this.employees = emps,
      error: err => this.error = 'Erreur lors du chargement des employés'
    });

    // Vérifier si on est en mode édition
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.taskService.getTaskById(+id).subscribe({
        next: t => this.task = t,
        error: err => this.error = 'Erreur lors du chargement de la tâche'
      });
    }
  }

  saveTask() {
    if (this.isEditMode) {
      this.taskService.updateTask(this.task).subscribe({
        next: () => this.router.navigate(['/manager/tasks']),
        error: err => this.error = 'Erreur lors de la mise à jour de la tâche'
      });
    } else {
      this.taskService.createTask(this.task).subscribe({
        next: () => this.router.navigate(['/manager/tasks']),
        error: err => this.error = 'Erreur lors de la création de la tâche'
      });
    }
  }

  cancel() {
    this.router.navigate(['/manager/tasks']);
  }
}
