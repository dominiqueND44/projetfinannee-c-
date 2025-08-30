import { Component } from '@angular/core';
import { ManagerService } from '../../../services/manager.service';
import { User, UserRole} from '../../../models/user';

@Component({
  selector: 'app-add-manager-employees',
  templateUrl: './add-manager-employees.component.html',
  styleUrls: ['./add-manager-employees.component.css']
})
export class AddManagerEmployeesComponent {
  employee: Partial<User> = {
    fullName: '',
    email: '',
    passwordHash: '', // ici sera utilisé pour saisir le mot de passe
    role: 'EMPLOYE' as UserRole
  };

  successMessage = '';
  errorMessage = '';

  constructor(private managerService: ManagerService) {}

onSubmit(): void {
  
  const payload = {
    fullName: this.employee.fullName,
    email: this.employee.email,
    password: this.employee.passwordHash
  };

  this.managerService.createEmployeeByManager(payload).subscribe({
    next: () => {
      this.successMessage = "Employé ajouté avec succès !";
      this.errorMessage = '';
      this.employee = { fullName: '', email: '', passwordHash: '', role: 'EMPLOYE' as UserRole };
    },
    error: (err) => {
      console.error('Erreur ajout employé:', err);
      this.errorMessage = 'Impossible d’ajouter cet employé.';
      this.successMessage = '';
    }
  });
}

}
