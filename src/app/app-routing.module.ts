import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartementsComponent } from './components/departements/departements.component';
import { UsersComponent } from './components/users/users.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component'; 
import { ManagerEmployeesComponent } from './components/manager-employees/manager-employees.component';
import { ManagerTasksComponent } from './components/manager-tasks/manager-tasks.component';
import { LogoutComponent } from './components/auth/logout/logout.component';
import { AddDepartementComponent } from './components/departements/add-departement/add-departement.component';
import { AddUserComponent } from './components/users/add-user/add-user.component';
import { AddManagerEmployeesComponent } from './components/manager-employees/add-manager-employees/add-manager-employees.component';
import { AddtasksComponent } from './components/tasks/addtasks/addtasks.component';
import { AddmanagerTasksComponent } from './components/manager-tasks/addmanager-tasks/addmanager-tasks.component';

const routes: Routes = [
  // Authhentification routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }, 

  // ADMIN
  { path: 'departements', component: DepartementsComponent },
  { path: 'departements/add', component: AddDepartementComponent },
  { path: 'departements/edit/:id', component: AddDepartementComponent },

  { path: 'users', component: UsersComponent },
  { path: 'users/add', component: AddUserComponent },
  { path: 'users/edit/:id', component: AddUserComponent },


  // MANAGER
  { path: 'manager/employees', component: ManagerEmployeesComponent },
  { path: 'manager/employees/add', component: AddManagerEmployeesComponent },

  { path: 'manager/tasks', component: ManagerTasksComponent },
  { path: 'manager/tasks/add', component: AddmanagerTasksComponent },
  { path: 'manager/tasks/edit/:id', component: AddmanagerTasksComponent },

  // EMPLOYE
  { path: 'tasks', component: TasksComponent },
  { path: 'tasks/add/edit/:id', component: AddtasksComponent },

  // Déconnexion
  { path: 'logout', component: LogoutComponent },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
