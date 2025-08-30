import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DepartementService } from '../../../services/departement.service';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../models/user';
import { Departement } from '../../../models/departement';

@Component({
  selector: 'app-add-departement',
  templateUrl: './add-departement.component.html',
  styleUrls: ['./add-departement.component.css']
})
export class AddDepartementComponent implements OnInit {
  id!: number;
  isEditMode = false;
  submitted = false;
  isLoading = false;
  potentialManagers: User[] = [];

  departementForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    managerId: new FormControl(null),
    description: new FormControl('')
  });

  constructor(
    private departementService: DepartementService,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadPotentialManagers();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEditMode = true;
      this.loadDepartement(this.id);
    }
  }

  get f() {
    return this.departementForm.controls;
  }

  loadPotentialManagers() {
    this.userService.getManagers().subscribe({
      next: (data: User[]) => {
        this.potentialManagers = data; // seulement les managers
      },
      error: (err) => console.error('Erreur lors du chargement des managers:', err)
    });
  }

  loadDepartement(id: number) {
    this.departementService.getById(id).subscribe({
      next: (dep: Departement) => {
        this.departementForm.patchValue({
          name: dep.name,
          managerId: dep.manager?.id || null
        });
      },
      error: (err) => console.error('Erreur departement:', err)
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.departementForm.invalid) return;

    this.isLoading = true;
    const payload = { ...this.departementForm.value };

    if (this.isEditMode) {
      this.departementService.update(this.id, payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/departements']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error(err);
        }
      });
    } else {
      this.departementService.create(payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/departements']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error(err);
        }
      });
    }
  }
}
