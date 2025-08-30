import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { DepartementService } from '../../../services/departement.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserRole } from '../../../models/user';
import { Departement } from '../../../models/departement';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent implements OnInit {

  id!: number;
  isEditMode = false;
  submitted = false;
  isLoading = false;

  roles = Object.values(UserRole); 
  departements: Departement[] = [];

  userForm: FormGroup = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    passwordHash: new FormControl('', [Validators.minLength(6)]),
    role: new FormControl(UserRole.EMPLOYE, [Validators.required]),
    departementId: new FormControl(null)
  });

  constructor(
    private userService: UserService,
    private departementService: DepartementService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadDepartements();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEditMode = true;
      this.loadUser(this.id);
      this.userForm.get('passwordHash')?.clearValidators();
      this.userForm.get('passwordHash')?.updateValueAndValidity();
    } else {
      this.userForm.get('passwordHash')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.userForm.get('passwordHash')?.updateValueAndValidity();
    }
  }

  get f() {
    return this.userForm.controls;
  }

  loadDepartements() {
    this.departementService.getAll().subscribe({
      next: (data: Departement[]) => this.departements = data,
      error: (err) => console.error('Erreur chargement départements', err)
    });
  }

 loadUser(id: number) {
  this.userService.getById(id).subscribe({
    next: (user: any) => {
      // Chercher le departementId correspondant au departementName
      let departementId = null;
      if (user.departementName && this.departements.length > 0) {
        const dep = this.departements.find(d => d.name === user.departementName);
        if (dep) departementId = dep.id;
      }

      this.userForm.patchValue({
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        departementId: departementId
      });
    },
    error: (err) => console.error('Erreur utilisateur:', err)
  });
}


  onSubmit() {
    this.submitted = true;
    if (this.userForm.invalid) return;

    this.isLoading = true;

    if (this.isEditMode) {
      // MODE ÉDITION (PUT)
      const payload: any = {
        id: this.id,
        fullName: this.f['fullName'].value,
        email: this.f['email'].value,
        role: this.f['role'].value,
        departementId: this.f['departementId'].value || null
      };

      if (this.f['passwordHash'].value) {
        payload.password = this.f['passwordHash'].value;
      }

      this.userService.update(this.id, payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Erreur update:', err.error?.errors || err);
          alert('Erreur lors de la mise à jour: ' + (err.error?.title || err.message));
        }
      });

    } else {
      // MODE CRÉATION (POST)
      const payload: any = {
        fullName: this.f['fullName'].value,
        email: this.f['email'].value,
        passwordHash: this.f['passwordHash'].value,
        role: this.f['role'].value,
        departementId: this.f['departementId'].value || null
      };

      this.userService.create(payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Erreur création:', err.error || err);
          alert('Erreur lors de la création: ' + (err.error?.title || err.message));
        }
      });
    }
  }

 
}