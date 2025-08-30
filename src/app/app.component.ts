import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { UserRole, User } from './models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Gestion des Ressources Humaines';
  user: User | null = null; // Utilisateur connecté

  constructor(
   public authService: AuthService, 
    private router: Router
  ) {}

  ngOnInit(): void {
  
    this.authService.user$.subscribe(user => {
      this.user = user;
    });
  }


  get UserRole() {
    return UserRole;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
