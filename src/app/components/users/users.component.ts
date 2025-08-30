import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  users: User[] = [];
  isLoading = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAll().subscribe({
      next: (data: any[]) => {
        // Mapper le nom du département pour chaque utilisateur
        this.users = data.map(u => ({
          ...u,
          departement: { name: u.departementName || 'Non assigné' }
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur de chargement des utilisateurs:', err);
        this.isLoading = false;
      }
    });
  }

  deleteUser(id: number) {
    if(!confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;

    this.userService.delete(id).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== id);
      },
      error: (err) => console.error('Erreur lors de la suppression:', err)
    });
  }
}
