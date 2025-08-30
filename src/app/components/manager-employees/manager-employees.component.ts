import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { ManagerService } from '../../services/manager.service';

@Component({
  selector: 'app-manager-employees',
  templateUrl: './manager-employees.component.html',
  styleUrls: ['./manager-employees.component.css']
})
export class ManagerEmployeesComponent implements OnInit {

  employees: User[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private managerService: ManagerService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading = true;
    this.managerService.getEmployeesByManager().subscribe({
      next: (data: User[]) => {
        this.employees = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur chargement employés:', err);
        this.errorMessage = 'Impossible de charger les employés.';
        this.isLoading = false;
      }
    });
  }

deleteEmployee(id: number): void {
    this.managerService.deleteEmploye(id).subscribe({
      next: () => {
        this.employees = this.employees.filter(e => e.id !== id);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression de l\'employé:', err);
        this.errorMessage = 'Impossible de supprimer l\'employé.';
      }
    });
  }
}
