import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DepartementsComponent } from './components/departements/departements.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { UsersComponent } from './components/users/users.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { ManagerEmployeesComponent } from './components/manager-employees/manager-employees.component';
import { ManagerTasksComponent } from './components/manager-tasks/manager-tasks.component';
import { LogoutComponent } from './components/auth/logout/logout.component';
import { AddDepartementComponent } from './components/departements/add-departement/add-departement.component';
import { AddUserComponent } from './components/users/add-user/add-user.component';
import { AddManagerEmployeesComponent } from './components/manager-employees/add-manager-employees/add-manager-employees.component';
import { AddtasksComponent } from './components/tasks/addtasks/addtasks.component';
import { AddmanagerTasksComponent } from './components/manager-tasks/addmanager-tasks/addmanager-tasks.component';


@NgModule({
  declarations: [
    AppComponent,
    DepartementsComponent,
    LoginComponent,
    RegisterComponent,
    TasksComponent,
    UsersComponent,
    ManagerEmployeesComponent,
    ManagerTasksComponent,
    LogoutComponent,
    AddDepartementComponent,
    AddUserComponent,
    AddManagerEmployeesComponent,
    AddtasksComponent,
    AddmanagerTasksComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
