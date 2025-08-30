import { Component, OnInit } from '@angular/core';
import { DepartementService } from '../../services/departement.service';
import { Departement } from '../../models/departement';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-departements',
  templateUrl: './departements.component.html',
  styleUrls: ['./departements.component.css']
})
export class DepartementsComponent implements OnInit {

  departements: Departement[] = [];

  constructor(
    private departementService: DepartementService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/']);
      return;
    }

    this.getAll();
  }

  getAll(): void {
    this.departementService.getAll().subscribe(
      (data: Departement[]) => {
        this.departements = data;
      },
      (error) => {
        console.error('Erreur de chargement des départements:', error);
      }
    );
  }
  
  deleteDepartement(id: number): void {
    this.departementService.delete(id).subscribe(
      () => {
        this.departements = this.departements.filter(d => d.id !== id);
      },
      (error) => {
        console.error('Erreur lors de la suppression du département:', error);
      }
    );
  }

}
