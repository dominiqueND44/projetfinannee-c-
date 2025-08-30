import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { UserRole } from '../../../models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  fullName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  role: UserRole = UserRole.EMPLOYE;
  departementId: number | null = null;
  departements: any[] = [];
  error: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.getDepartements().subscribe({
      next: data => this.departements = data,
      error: err => {
        this.error = 'Erreur lors du chargement des départements.';
        console.error(err);
      }
    });
  }

  ngAfterViewInit() {
  // Toggle password visibility
  const togglePassword = (buttonId: string, inputId: string) => {
    const button = document.querySelector(buttonId);
    const input = document.querySelector(inputId);
    
    button?.addEventListener('click', function() {
      const type = input?.getAttribute('type') === 'password' ? 'text' : 'password';
      input?.setAttribute('type', type);
      
    });
  };
  
  togglePassword('#togglePassword', '#password');
  togglePassword('#toggleConfirmPassword', '#confirmPassword');
}

  onRegister(): void {
    this.error = null;

    if (this.password !== this.confirmPassword) {
      this.error = "Les mots de passe ne correspondent pas.";
      return;
    }

    if (!this.departementId) {
      this.error = "Veuillez sélectionner un département.";
      return;
    }

    this.authService.register({
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role,
      departementId: this.departementId
    }).subscribe({
      next: () => {
        this.authService.login({ email: this.email, password: this.password }).subscribe({
          next: () => this.router.navigate(['/']),
          error: err => {
            this.error = "Erreur lors de la connexion automatique.";
            console.error(err);
          }
        });
      },
      error: err => {
        this.error = "Erreur lors de l'inscription : " + (err.error?.message || err.message);
        console.error(err);
      }
    });
  }
}
