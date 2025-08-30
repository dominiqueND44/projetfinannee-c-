// login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, LoginRequest } from '../../../services/auth.service';
import { UserRole } from '../../../models/user';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    const credentials: LoginRequest = { email: this.email, password: this.password };

    this.auth.login(credentials).subscribe({
      next: res => {
        switch (res.role) {
          case UserRole.ADMIN:
            this.router.navigate(['/departements']);
            break;
          case UserRole.MANAGER:
            this.router.navigate(['/manager/employees']);
            break;
          case UserRole.EMPLOYE:
            this.router.navigate(['/tasks']);
            break;
          default:
            this.router.navigate(['/login']);
            break;
        }
      },
      error: () => {
        this.error = 'Email ou mot de passe incorrect';
      }
    });
  }
}
